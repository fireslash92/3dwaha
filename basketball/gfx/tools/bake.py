"""Build the Above the Rim cast from the CC0 MakeHuman base mesh and targets.
usage: python bake.py <mpfb2 dir> <HumanGenWeb dir> <out dir>"""
import sys,json,gzip,os,functools
import numpy as np
from PIL import Image
MP=sys.argv[1]+'/src/mpfb/data/';HG=sys.argv[2]+'/data/';OUT=sys.argv[3]
os.makedirs(OUT,exist_ok=True)
# ---------- source mesh
V=[];VT=[];groups={};g=None
for l in open(MP+'3dobjs/base.obj'):
    s=l.split()
    if not s:continue
    if s[0]=='v':V.append([float(x) for x in s[1:4]])
    elif s[0]=='vt':VT.append([float(x) for x in s[1:3]])
    elif s[0]=='g':g=s[1]
    elif s[0]=='f':groups.setdefault(g,[]).append([[int(x or 0)-1 for x in (p.split('/')+['0'])[:2]] for p in s[1:]])
V=np.array(V);VT=np.array(VT)
@functools.lru_cache(None)
def target(name):
    p=MP+'targets/'+name+'.target.gz';i=[];d=[]
    for l in gzip.open(p,'rt'):
        s=l.split()
        if len(s)==4 and s[0]!='#':i.append(int(s[0]));d.append([float(x) for x in s[1:]])
    return np.array(i,int),np.array(d).reshape(-1,3)
def add(v,name,w):
    if abs(w)<1e-4 or not os.path.exists(MP+'targets/'+name+'.target.gz'):
        if abs(w)>1e-4:print('missing',name)
        return
    i,d=target(name);v[i]+=d*w
def split(x,names):  # piecewise linear blend
    n=len(names)-1;x=min(max(x,0),.99999)*n;k=int(x)
    return [(names[k],1-(x-k)),(names[k+1],x-k)]
def human(sp):
    v=V.copy();g=sp.get('gender','male')
    ages=[('child',1-sp['young']),('young',sp['young'])] if 'young' in sp else [('young',1-sp.get('old',0)),('old',sp.get('old',0))]
    mus=split(sp.get('muscle',.6),['minmuscle','averagemuscle','maxmuscle']);wei=split(sp.get('weight',.45),['minweight','averageweight','maxweight'])
    h=sp.get('height',.5);hn='maxheight' if h>.5 else 'minheight';hw=abs(h-.5)*2
    for a,wa in ages:
        for r,wr in sp['race'].items():add(v,f'macrodetails/{r}-{g}-{a}',wa*wr)
        for m,wm in mus:
            for w,ww in wei:
                add(v,f'macrodetails/universal-{g}-{a}-{m}-{w}',wa*wm*ww)
                add(v,f'macrodetails/height/{g}-{a}-{m}-{w}-{hn}',wa*wm*ww*hw)
                add(v,f'macrodetails/proportions/{g}-{a}-{m}-{w}-idealproportions',wa*wm*ww*sp.get('ideal',.5))
    for n,w in sp.get('detail',{}).items():add(v,n,w)
    return v
# ---------- rig
rig=json.load(open(MP+'rigs/standard/rig.game_engine.json'));wj=json.load(open(MP+'rigs/standard/weights.game_engine.json'))['weights']
bones=[];
def visit(b):
    bones.append(b)
    for k in rig:
        if rig[k]['parent']==b:visit(k)
visit('Root')
BI={b:i for i,b in enumerate(bones)};parents=[BI.get(rig[b]['parent'],-1) for b in bones]
W=np.zeros((len(V),len(bones)))
for b,l in wj.items():
    if b in BI:
        for i,w in l:W[i,BI[b]]=w
s=W.sum(1);W[s==0,BI['head']]=1;W/=W.sum(1)[:,None]
def cube(v,name):return v[sorted({p[0] for f in groups[name] for p in f})].mean(0)
def joints(v):return np.array([cube(v,rig[b]['head']['cube_name']) for b in bones])
# ---------- mesh helpers
def tri(q):
    q=np.array(q);return np.concatenate([q[:,[0,1,2]],q[:,[0,2,3]]])
def normals(v,t):
    n=np.zeros_like(v);f=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]])
    for k in range(3):np.add.at(n,t[:,k],f)
    return n/np.maximum(np.linalg.norm(n,axis=1),1e-9)[:,None]
body=groups['body'];BQ=np.array([[p[0] for p in f] for f in body]);BT=np.array([[p[1] for p in f] for f in body]);BTri=tri(BQ)
nb=BQ.max()+1
edges=np.unique(np.sort(np.concatenate([BQ[:,[i,(i+1)%4]] for i in range(4)]),1),axis=0)
def smooth(x,mask,n,e=edges,lam=.5):
    x=x.copy();deg=np.zeros(len(x));np.add.at(deg,e[:,0],1);np.add.at(deg,e[:,1],1)
    for _ in range(n):
        a=np.zeros_like(x);np.add.at(a,e[:,0],x[e[:,1]]);np.add.at(a,e[:,1],x[e[:,0]])
        a/=np.maximum(deg,1).reshape((-1,)+(1,)*(x.ndim-1));x=np.where(mask.reshape((-1,)+(1,)*(x.ndim-1)),x+(a-x)*lam,x)
    return x
def ss(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def wsum(*names):return sum(W[:nb,BI[n]] for n in names)
armW={s:wsum('upperarm_'+s,'lowerarm_'+s,'hand_'+s,*[b for b in bones if b.endswith('_'+s) and b.split('_')[0] in('thumb','index','middle','ring','pinky')]) for s in 'lr'}
legW={s:wsum('thigh_'+s,'calf_'+s,'foot_'+s,'ball_'+s) for s in 'lr'}
headW=wsum('head','neck_01');footW=wsum('foot_l','foot_r','ball_l','ball_r')
def hang(th,y,r,slope,ymax,ny=70,nt=64,sm=3):
    """Drape: polar radius grid that may only fall outwards (or in at `slope`) from top to bottom"""
    y0=y.min();G=np.zeros((ny,nt));ti=((th/(2*np.pi))%1*nt).astype(int)%nt;yi=np.clip(((ymax-y)/(ymax-y0+1e-6)*(ny-1)).round().astype(int),0,ny-1)
    np.maximum.at(G,(yi,ti),r)
    for _ in range(8):
        N=np.maximum.reduce([np.roll(G,1,1),np.roll(G,-1,1)]);G=np.where(G==0,N*.99,G)
    dy=(ymax-y0)/(ny-1)
    for i in range(1,ny):G[i]=np.maximum(np.where(G[i]==0,G[i-1],G[i]),G[i-1]-slope*dy)
    for _ in range(sm):G=(G+np.roll(G,1,1)+np.roll(G,-1,1))/3
    for _ in range(sm):
        P=np.pad(G,((1,1),(0,0)),'edge');G=np.maximum(G*.985,(P[:-2]+P[1:-1]+P[2:])/3)
    def at(t,yy):
        u=(t/(2*np.pi))%1*nt-.5;v=np.clip((ymax-yy)/(ymax-y0+1e-6)*(ny-1),0,ny-1.001)
        a=np.floor(u).astype(int);fu=u-a;b=v.astype(int);fv=v-b
        f=lambda i,j:G[i,j%nt]
        return (f(b,a)*(1-fu)+f(b,a+1)*fu)*(1-fv)+(f(b+1,a)*(1-fu)+f(b+1,a+1)*fu)*fv
    return at
S=.1
class Part:
    def __init__(s,name,pos,quads,uv=None,w=None,edge=None,attr=None,tris=None):
        s.name=name;s.pos=pos;s.tri=tri(quads) if tris is None else tris;s.uv=uv;s.w=w;s.edge=edge;s.attr=attr
def cloth(v,n,J,kind,sleeve=None,off=.012,hem=None,leg=None,slope=.16,iters=14):
    """Garments grow out of the body surface; `edge` is a signed distance the shader cuts at."""
    p=v[:nb]*S;J=J*S;j=lambda b:J[BI[b]]
    pel=j('pelvis');neck=j('neck_01');arm=armW['l']+armW['r'];legs=legW['l']+legW['r']
    E=np.full(nb,9.);P=p.copy()
    if kind=='top':
        sm=smooth(p,np.ones(nb,bool),iters);nn=normals(np.concatenate([sm,v[nb:]*S]),BTri)[:nb]
        P=sm+nn*(off+.004)
        P=np.where((((P-p)*n).sum(1)<off*.7)[:,None],p+n*off*.9,P)
        # hang from the chest down
        chest=j('spine_03')[1]+(.06 if sleeve!=2 else .13);zc=j('spine_02')[2];tor=(arm<.35)&(p[:,1]<chest)&(p[:,1]>pel[1]-.18)&(legs<.98)
        th=np.arctan2(P[:,0],P[:,2]-zc);R=np.hypot(P[:,0],P[:,2]-zc)
        at=hang(th[tor],P[tor,1],R[tor],slope,chest)
        k=ss(chest,chest-.09,P[:,1])*(1-ss(.3,.6,arm))
        q=np.maximum(R,at(th,P[:,1])+.002)
        nr=R+(q-R)*k;P[:,0]=np.sin(th)*nr;P[:,2]=zc+np.cos(th)*nr
        fl=(.016 if sleeve!=2 else .0)*ss(pel[1]+.16,pel[1],P[:,1])*(1-ss(.1,.4,arm));P[:,0]+=np.sin(th)*fl;P[:,2]+=np.cos(th)*fl
        E=np.where(arm<.35,np.minimum(E,P[:,1]-hem),E)
        cy=neck[1]+.0;front=ss(-.03,.05,p[:,2]-neck[2])
        rx=.082 if sleeve is None else .07;ry=(.034 if sleeve is None else .02)+front*(.075 if sleeve is None else .018)
        below=P[:,1]<cy
        en=np.where(below,(np.sqrt((P[:,0]/rx)**2+((P[:,1]-cy)/ry)**2)-1)*np.minimum(rx,ry)*1.1,np.abs(P[:,0])-rx)
        E=np.minimum(E,en)
        if sleeve==2:E=np.minimum(E,np.where(arm<.5,cy+.004-P[:,1],9))
        for sd,sg in(('l',1),('r',-1)):
            sh=j('upperarm_'+sd);el=j('lowerarm_'+sd);ax=el-sh;L=np.linalg.norm(ax);ax/=L
            if sleeve is None:
                c=sh+np.array([0,-.035,0]);ell=(np.sqrt(((P[:,1]-c[1])/np.where(P[:,1]>c[1],.19,.108))**2+((P[:,2]-c[2])/.088)**2)-1)*.095
                e=np.maximum(ell,(abs(sh[0])-.026)-P[:,0]*sg)
                e=np.where(armW[sd]>.9,-.06,e)
            else:
                e=sleeve*L*(1 if sleeve<=1 else 1)-((p-sh)@ax)
                wr=j('hand_'+sd)
                if sleeve>1:e=np.where(armW[sd]>.5,np.minimum(.3,((wr-p)@((wr-el)/np.linalg.norm(wr-el)))+.0),.3)
                else:e=np.where(armW[sd]>.3,e,.3)
            E=np.where(P[:,0]*sg>0,np.minimum(E,e),E)
        E=np.where(headW>.8,-.1,E)
    else:
        sm=smooth(p,np.ones(nb,bool),10);nn=normals(np.concatenate([sm,v[nb:]*S]),BTri)[:nb]
        P=p+nn*(off*(1-.6*ss(pel[1]-.05,pel[1]+.03,p[:,1])))[:,None]
        top=pel[1]+.075
        for sd,sg in(('l',1),('r',-1)):
            hp=j('thigh_'+sd);kn=j('calf_'+sd);an=j('foot_'+sd);y=p[:,1]
            u=np.clip((hp[1]-y)/(hp[1]-kn[1]),0,1)[:,None];u2=np.clip((kn[1]-y)/(kn[1]-an[1]),0,1)[:,None]
            cen=np.where(y[:,None]>kn[1],hp+(kn-hp)*u,kn+(an-kn)*u2);cen[:,0]+=sg*.012*(1-u[:,0])
            side=(P[:,0]*sg>=-.002)
            d=P-cen;th=np.arctan2(d[:,0],d[:,2]);R=np.hypot(d[:,0],d[:,2])
            m=side&(y<hp[1]+.03)&(y>an[1]-.02)&(footW<.5)&(arm<.05)
            at=hang(th[m],y[m],R[m],-.10 if leg=='short' else .13,hp[1]+.03,sm=4)
            k=ss(hp[1]+.03,hp[1]-.06,y)*side
            q=np.maximum(R,at(th,np.clip(y,an[1]-.01,9)))
            nr=R+(q-R)*k;X=cen[:,0]+np.sin(th)*nr
            X=sg*np.maximum(X*sg,.003)
            P[:,0]=np.where(side,X,P[:,0]);P[:,2]=np.where(side,cen[:,2]+np.cos(th)*nr,P[:,2])
            low=kn[1]+.045 if leg=='short' else an[1]+.02
            E=np.where(side,np.minimum(E,y-low),E)
        E=np.minimum(E,top-p[:,1]);E=np.where(arm>.4,-.1,E);E=np.where((footW>.7),-.1,E)
    return P/S,E
def cylgrid(ny,nt):
    q=[]
    for i in range(ny-1):
        for k in range(nt):q.append([i*(nt+1)+k,(i+1)*(nt+1)+k,(i+1)*(nt+1)+k+1,i*(nt+1)+k+1])
    return np.array(q)
def skirt(v,J,P,ny=40,nt=48,flare=.16,bot=.03):
    """Long robe hanging from the chest as one tube around the body and both legs"""
    p=P[:nb]*S;J=J*S;j=lambda b:J[BI[b]];pel=j('pelvis');an=j('foot_l');arm=armW['l']+armW['r'];kn=j('calf_l')[1]
    ytop=j('upperarm_l')[1]-.135;zc=j('spine_02')[2]
    m=(arm<.12)&(p[:,1]<ytop+.03)&(p[:,1]>an[1])&(footW<.4)
    th=np.arctan2(p[:,0],p[:,2]-zc);at=hang(th[m],p[m,1],np.hypot(p[m,0],p[m,2]-zc)+.004,-flare*.10,ytop+.03,ny=90,sm=7)
    ys=np.linspace(ytop,an[1]-.045+bot,ny);ts=np.linspace(-np.pi,np.pi,nt+1)
    near=(arm<.6)&(p[:,1]>ytop-.26)&(p[:,1]<ytop+.05);pt=p[near];tt=np.arctan2(pt[:,0],pt[:,2]-zc);rt=np.hypot(pt[:,0],pt[:,2]-zc)
    def skin_r(y):
        o=np.zeros(nt+1)
        for k,a in enumerate(ts):
            g=np.exp(-(((tt-a+np.pi)%(2*np.pi)-np.pi)/.10)**2-((pt[:,1]-y)/.014)**2)+1e-12;o[k]=(g*rt).sum()/g.sum()
        o=o[:-1]
        for _ in range(2):o=(o*2+np.roll(o,1)+np.roll(o,-1))/4
        return np.r_[o,o[0]]
    pos=[];uv=[];w=np.zeros((ny*(nt+1),len(bones)));e=[]
    st=[('spine_03',j('spine_03')[1]+.05),('spine_02',j('spine_02')[1]+.05),('spine_01',j('spine_01')[1]+.04),('pelvis',pel[1])]
    for i,y in enumerate(ys):
        r=at(ts,np.full(nt+1,max(y,an[1]+.01)));r[-1]=r[0]
        if y>ytop-.24:f=ss(ytop-.03,ytop-.24,y);r=(skin_r(y)-.006+.012*ss(ytop-.03,ytop-.11,y))*(1-f)+r*f
        d=max(0,(pel[1]+.05-y)/(pel[1]-an[1]));r=r*(1+.035*np.cos(ts*7+.6)*d+.02*np.cos(ts*11)*d)+flare*.22*d
        for k in range(nt+1):
            a=i*(nt+1)+k;pos.append([np.sin(ts[k])*r[k],y,zc+np.cos(ts[k])*r[k]]);uv.append([k/nt*4,i/ny*4]);e.append(1)
            if y>pel[1]:
                for (n0,y0),(n1,y1) in zip(st,st[1:]):
                    if y>=y0:w[a,BI[n0]]=1;break
                    if y>=y1:f=(y-y1)/(y0-y1);w[a,BI[n0]]=f;w[a,BI[n1]]=1-f;break
                continue
            left=ss(-.7,.7,np.sin(ts[k]));t=ss(pel[1],pel[1]-.24,y)*.92;c=ss(kn+.10,kn-.2,y)*.62
            w[a,BI['pelvis']]=1-t
            for sd,q in(('l',left),('r',1-left)):w[a,BI['thigh_'+sd]]=t*q*(1-c);w[a,BI['calf_'+sd]]=t*q*c
    return np.array(pos)/S,cylgrid(ny,nt),np.array(uv),w,np.array(e)
def headshell(v,J,kind,nt=48,hairv=None):
    p=v[:nb]*S;hd=p[(W[:nb,BI['head']]>.6)];J=J*S
    top=hd[:,1].max();ear=J[BI['head']];sk=hd[hd[:,1]>top-.11];zc=(sk[:,2].min()+sk[:,2].max())/2
    def ring(y,ts,pad):
        m=np.abs(hd[:,1]-y)<.018;q=hd[m];t=np.arctan2(q[:,0],q[:,2]-zc);r=np.hypot(q[:,0],q[:,2]-zc)
        o=[]
        for a in ts:
            d=np.abs((t-a+np.pi)%(2*np.pi)-np.pi);o.append(r[d<.35].max() if (d<.35).any() else .08)
        o=np.array(o)
        for _ in range(4):o=(o+np.roll(o[:-1],1)[np.r_[0:len(o)-1,0]]+np.roll(o[:-1],-1)[np.r_[0:len(o)-1,0]])/3
        o[-1]=o[0];return o+pad
    ts=np.linspace(-np.pi,np.pi,nt+1);rows=[];w=np.zeros((0,len(bones)));E=None
    if kind=='band':
        lift=np.zeros(nt+1)
        if hairv is not None:
            hv=hairv*S;m=np.abs(hv[:,1]-(top-.082))<.024;q=hv[m];t=np.arctan2(q[:,0],q[:,2]-zc);rr=np.hypot(q[:,0],q[:,2]-zc);base=ring(top-.082,ts,0)
            o=np.array([max(0,min(.016,(np.percentile(rr[np.abs((t-a+np.pi)%(2*np.pi)-np.pi)<.22],97) if (np.abs((t-a+np.pi)%(2*np.pi)-np.pi)<.22).any() else 0)-b-.002)) for a,b in zip(ts,base)])[:-1]
            o=np.maximum.reduce([o,np.roll(o,1),np.roll(o,-1)])
            for _ in range(4):o=(o*2+np.roll(o,1)+np.roll(o,-1))/4
            lift=np.r_[o,o[0]]
        for dy,pad in((-.022,.004),(-.021,.007),(-.012,.0085),(.006,.0085),(.017,.0075),(.018,.004)):
            y=top-.082+dy;r=ring(y,ts,0)+lift+pad;tilt=-.010*np.cos(ts)*-1
            rows.append(np.c_[np.sin(ts)*r,y+tilt,zc+np.cos(ts)*r])
    if kind=='kumma':
        b=top-.075;r0=ring(top-.075,ts,.010);r1=ring(top-.05,ts,.012);r1=np.maximum(r1,r0*.985)
        for h,k in((0,1),(.03,1.0),(.062,.985),(.083,.955),(.091,.90),(.0935,.6),(.094,.0001)):
            r=(r0 if h<.03 else r1)*k;tilt=.012*np.cos(ts)*(1 if h<.09 else k)
            rows.append(np.c_[np.sin(ts)*r,b+h+tilt,zc+np.cos(ts)*r])
    if kind=='massar':
        r0=ring(top-.07,ts,.004);b=top-.095;ny=30
        rows.append(np.c_[np.sin(ts)*(r0-.004),np.full(nt+1,b+.0)+.016*np.cos(ts),zc+np.cos(ts)*(r0-.004)])
        for i in range(ny):
            f=i/(ny-1);h=f*.125;env=np.sin(min(1,(f*1.02+.16)/.62)*np.pi/2)*1.0 if f<.47 else np.cos((f-.47)/.53*np.pi/2)**.62
            tw=np.abs(np.sin(f*np.pi*3.4+ts*1.0+.5*np.sin(ts*2)))**.7
            r=(r0*(1 if f<.47 else max(env,.0001))+(.012+.022*env+.011*tw*(env>.15))*(1 if f<.47 else env))
            rows.append(np.c_[np.sin(ts)*r,b+h+.020*np.cos(ts)+.004*np.sin(ts*2),zc+np.cos(ts)*r])
    if kind=='hijab':
        neck=J[BI['neck_01']];m=((headW>.5)|((armW['l']+armW['r'])<.75))&(p[:,1]>neck[1]-.20);q=p[m];z0=zc-.012
        t=np.arctan2(q[:,0],q[:,2]-z0);r=np.hypot(q[:,0],q[:,2]-z0)+.017+.026*ss(neck[1]+.05,neck[1]-.03,q[:,1])
        at=hang(t,q[:,1],r,.12,q[:,1].max()+.012,ny=60,nt=48,sm=5)
        ys=np.r_[top+.016,top+.0145,top+.010,np.linspace(top-.002,neck[1]-.165,38)];nr=len(ys);es=[];ws=[]
        fy=ear[1]+.030;k0=[.0001,.35,.62]
        for i,y in enumerate(ys):
            r=at(ts,np.full(nt+1,min(y,top-.012)))*(k0[i] if i<3 else min(1,.80+.2*(i-2)/4))
            fold=.0045*np.sin(ts*9+y*55)*ss(ear[1]-.05,neck[1]-.05,y);r=r+fold;r[-1]=r[0]
            x=np.sin(ts)*r;z=z0+np.cos(ts)*r;rows.append(np.c_[x,np.full(nt+1,y),z])
            e=(np.sqrt((x/.068)**2+((y-fy)/.092)**2)-1)*.07;e=np.where(z>zc-.0,e,.2)
            e=np.minimum(e,(y-(neck[1]-.150+.030*np.cos(ts*2))));es.append(e)
            hh=ss(neck[1]-.01,neck[1]+.09,y);o=np.zeros((nt+1,len(bones)));o[:,BI['head']]=hh;o[:,BI['spine_03']]=1-hh;ws.append(o)
        E=np.concatenate(es);w=np.concatenate(ws)
    ny=len(rows);pos=np.concatenate(rows)
    if not len(w):w=np.zeros((len(pos),len(bones)));w[:,BI['head']]=1
    uv=np.array([[k/nt,i/(ny-1)] for i in range(ny) for k in range(nt+1)])
    return pos/S,cylgrid(ny,nt),uv,w,E
def proxy(v,path):
    d=json.load(open(HG+'proxies/'+path+'.json')) if isinstance(path,str) else path
    sc=np.array([abs(v[d['scale'][a][0],i]-v[d['scale'][a][1],i])/d['scale'][a][2] for i,a in enumerate('xyz')])
    f=np.array(d['fit']);i=f[:,:3].astype(int);w=f[:,3:6]
    pos=(v[i]*w[:,:,None]).sum(1)+f[:,6:9]*sc;ww=(W[i]*w[:,:,None]).sum(1)
    m=np.array(d['map']);return pos[m],np.array(d['quads']).reshape(-1,4),np.array(d['uv']).reshape(-1,2),ww[m],m
# ---------- cast
C='caucasian';A='african';I='asian'
def sp(**k):return k
D_=lambda **k:{a.replace('__','/').replace('_','-'):b for a,b in k.items()}
CAST={
 'salem':sp(race={C:.45,A:.4,I:.15},muscle=.68,weight=.36,height=.55,young=.93,hair='hair/short02',brow='eyebrow001',skin='a',shoulders=1),
 'mazen':sp(race={C:.8,I:.2},muscle=.6,weight=.42,height=.49,young=.96,hair='hair/short01',brow='eyebrow001',skin='c'),
 'rashid':sp(race={C:.7,A:.3},muscle=.8,weight=.5,height=.53,old=.12,hair='hair/short04',brow='eyebrow002',skin='c',beard=1),
 'hamad':sp(race={C:.65,A:.35},muscle=.5,weight=.55,height=.5,old=.62,hair=None,brow='eyebrow001',skin='o',beard=.95),
 'nasser':sp(race={A:.75,C:.25},muscle=.72,weight=.44,height=.52,old=.02,hair='hair/afro01',brow='eyebrow005',skin='a',beard=.35),
 'yusuf':sp(race={A:.6,C:.4},muscle=.74,weight=.46,height=.72,old=.02,hair='hair/short01',brow='eyebrow005',skin='a'),
 'maryam':sp(gender='female',race={C:.65,I:.2,A:.15},muscle=.45,weight=.45,height=.5,old=.02,hair=None,brow='eyebrow001',skin='f',detail={'breast/female-young-averagemuscle-averageweight-mincup-averagefirmness':1}),
 'dad':sp(race={C:.6,A:.4},muscle=.5,weight=.6,height=.5,old=.5,hair=None,brow='eyebrow001',skin='o',beard=1),
 'ath1':sp(race={A:.5,I:.5},muscle=.78,weight=.5,height=.62,old=.03,hair='hair/short02',brow='eyebrow005',skin='a',beard=.6),
 'ath2':sp(race={C:.5,A:.5},muscle=.85,weight=.52,height=.6,old=.1,hair='hair/short04',brow='eyebrow002',skin='c',beard=.8),
 'kid1':sp(race={C:.5,A:.5},muscle=.55,weight=.45,height=.5,young=.45,hair='hair/short02',brow='eyebrow005',skin='a'),
 'kid2':sp(race={C:.8,I:.2},muscle=.55,weight=.45,height=.5,young=.45,hair='hair/short01',brow='eyebrow004',skin='c'),
}
MORPH={'talk':[('mouth-open',.75)],'smile':[('mouth-corner-puller',.9),('mouth-part-later',.35)],'blink':[('eye-left-closure',1),('eye-right-closure',1)],'focus':[('eyebrows-left-down',.8),('eyebrows-right-down',.8)]}
EXP='expression/units/caucasian/'
eye=json.load(open(HG+'eye.json'))
chunks=[];size=0
def put(a,ty):
    global size
    a=np.ascontiguousarray(a.astype(ty));b=a.tobytes();b+=b'\0'*(-len(b)%4);chunks.append(b);o=size;size+=len(b);return [o,int(a.size),ty]
shared={};man={'bones':bones,'parents':parents,'chars':{},'shared':shared}
FACES={};WRAP={};x0=V[:,0]
def welds(uvs,verts):  # split verts by uv
    key={};mp=[];uv=[];idx=np.zeros(verts.shape,int)
    for a in range(verts.shape[0]):
        for b in range(4):
            k=(verts[a,b],uvs[a,b])
            if k not in key:key[k]=len(mp);mp.append(k[0]);uv.append(VT[k[1]])
            idx[a,b]=key[k]
    return idx,np.array(mp),np.array(uv)
def top4(w):
    o=np.argsort(-w,1)[:,:4];q=np.take_along_axis(w,o,1);q=q/q.sum(1)[:,None];q=np.round(q*255);q[:,0]+=255-q.sum(1);return o,q
def share(key,quads,uv,w):
    if key in shared:return
    o,q=top4(w);t=tri(quads);shared[key]={'index':put(t.ravel(),'<u2' if t.max()<65536 else '<u4'),'uv':put(np.clip(uv,-8,8).ravel()*4096,'<i2') ,'skin':put(o.ravel(),'|u1'),'weight':put(q.ravel(),'|u1')}
bidx,bmap,buv=welds(BT,BQ)
TQ=np.array([[p[0] for p in f] for g in('helper-upper-teeth','helper-lower-teeth') for f in groups[g]]);TU,TI=np.unique(TQ,return_inverse=True);TI=TI.reshape(TQ.shape)
def teeth(v,variants,emit):emit('teeth','teeth',v[TU],TI,np.zeros((len(TU),2)),W[TU],morph=[variants[m][TU] for m in MORPH])
def build(name,sp):
    v=human(sp);
    J=joints(v);ground=v[:nb,1].min();v[:,1]-=ground;J[:,1]-=ground
    k=sp.get('head',1.05) # a touch of caricature keeps faces readable from the stands
    hp=J[BI['head']];hw=np.clip(W[:,BI['head']],0,1)[:,None];v+= (v-hp)*(k-1)*hw
    J=joints(v);n=normals(v,BTri)[:nb]
    variants={m:v.copy() for m in MORPH}
    for m,l in MORPH.items():
        for t,w in l:add(variants[m],EXP+t,w)
    parts={}
    def emit(key,skey,pos,quads,uv,w,edge=None,attr=None,morph=None,nrm=None,extra=None,ownuv=False):
        share(skey,quads,uv,w)
        if nrm is None:
            # weld by position so uv seams stay smooth
            _,inv=np.unique(np.round(pos,4),axis=0,return_inverse=True);inv=inv.ravel()
            u=np.zeros((inv.max()+1,3));u[inv]=pos;nn=normals(u,inv[tri(quads)]);nrm=nn[inv]
        o={'s':skey,'pos':put((pos*S*10000).ravel(),'<i2'),'nrm':put((nrm*127).ravel(),'|i1')}
        if edge is not None:o['edge']=put((np.clip(edge,-.3,.3)*100000).ravel(),'<i2')
        if attr is not None:o['mask']=put(np.clip(attr*127,-127,127).ravel(),'|i1')
        if morph:o['morph']=[put(((m-pos)*S*20000).ravel(),'<i2') for m in morph]
        if extra:o.update(extra)
        if ownuv:o['uv']=put(np.clip(uv,-8,8).ravel()*4096,'<i2')
        parts[key]=o
    male=sp.get('gender')!='female';kid='young' in sp and sp['young']<.8
    jp=J*S;pel=jp[BI['pelvis']][1];p=v[:nb]*S
    # cut fields painted on the skin: sock height, right arm sleeve, beard density
    an=jp[BI['foot_l']][1];kn=jp[BI['calf_l']][1];sock=(an+.115-p[:,1])*(1-(armW['l']+armW['r']>.1))
    sock=np.where(armW['l']+armW['r']>.1,-.3,sock)
    el=jp[BI['lowerarm_r']];wr=jp[BI['hand_r']];sh=jp[BI['upperarm_r']];tt=(p-wr)@((el-wr)/np.linalg.norm(el-wr))
    slv=np.where(armW['r']>.6,np.minimum(tt-.0,.41-tt),-.1)
    chin=p[(W[:nb,BI['head']]>.5)]
    hd=W[:nb,BI['head']]>.5;top=p[hd,1].max();front=p[hd,2].max();ey=jp[BI['head']][1]
    eyey=proxy(v,eye)[0][:,1].mean()*S;eyez=proxy(v,eye)[0][:,2].max()*S
    lip=v[TU].mean(0)*S
    jaw=ss(lip[1]+.010,lip[1]-.016,p[:,1]+np.clip(np.abs(p[:,0])-.030,0,.05)*-.42)*hd*ss(ey-.12,ey-.105,p[:,1])
    m=np.hypot(p[:,0]/.031,(p[:,1]-lip[1])/.0125);jaw=jaw*ss(.8,1.15,m)
    mus=ss(.0,.004,p[:,1]-lip[1]-.008)*(1-ss(.017,.022,p[:,1]-lip[1]))*(1-ss(.026,.034,np.abs(p[:,0])))*hd*(p[:,2]>lip[2]-.025)
    er=hd&(np.abs(p[:,1]-eyey+.02)<.03);ix=np.where(er)[0][np.argmax(np.abs(p[er,0]))];earz=p[ix,2];print(name,'ear',p[ix].round(3),'head',jp[BI['head']].round(3))
    side=ss(.060,.067,np.abs(p[:,0]))*ss(earz+.014,earz+.024,p[:,2])*(1-ss(.0,.012,np.abs(p[:,0])-np.abs(p[ix,0])+.016))*(1-ss(-.03,-.005,p[:,1]-eyey))*ss(lip[1]-.02,lip[1],p[:,1])*hd
    front_=(p[:,2]>jp[BI['head']][2]-.02)
    beard=np.clip(np.maximum.reduce([jaw*front_,mus,side*front_]),0,1)*sp.get('beard',0)
    beard=smooth(beard,np.ones(nb,bool),2)
    J2=cloth(v,n,J,'top',None,.011,pel-.095,slope=.10);SH=cloth(v,n,J,'bottom',off=.010,leg='short')
    TE=cloth(v,n,J,'top',.62,.010,pel-.085,slope=.12);PA=cloth(v,n,J,'bottom',off=.008,leg='long')
    RB=cloth(v,n,J,'top',2,.019 if male else .024,jp[BI['upperarm_l']][1]-.25,slope=.0 if male else -.03,iters=30 if male else 60)
    topy=jp[BI['neck_01']][1];hemy={'jersey':pel-.095,'tee':pel-.085,'robe':pel}
    ath=name not in('hamad','maryam','dad');civ=name not in()
    vis=np.ones(nb,bool)
    if ath:
        hid=(J2[1]>.02)|(SH[1]>.035);foot=footW>.6;low=p[:,1]<an+.0;hid=hid|(foot&low)
    # one skin index per outfit
    def body_index(key,hidden):
        if key in shared:return
        keep=~hidden[BQ].all(1);shared[key]={'index':put(tri(bidx[keep]).ravel(),'<u2')}
    emit('body','body',v[bmap],bidx,buv,W[bmap],attr=None,nrm=n[bmap],morph=[variants[m][bmap] for m in MORPH],edge=np.stack([sock,slv],1)[bmap],extra={'beard':put(beard[bmap]*255,'|u1')})
    o={}
    if ath:o['kit']=(J2[1]>.02)|(SH[1]>.035)|((footW>.6)&(p[:,1]<an-.012))
    if ath:o['tee']=(TE[1]>.02)|(PA[1]>.03)|((footW>.6)&(p[:,1]<an-.012))
    if male or not ath:o['robe']=(RB[1]>.02)|((legW['l']+legW['r'])>.5)&(p[:,1]>an+.05)|((W[:nb,BI['pelvis']]>.3))
    if name=='maryam':o['robe']|=(footW>.6)&(p[:,1]<an-.012)
    parts['skins']={k:put(tri(bidx[~h[BQ].all(1)]).ravel(),'<u2') for k,h in o.items()}
    def garment(key,PE,uvkind):
        P,E=PE
        if key not in FACES:
            near=(E>-.075)[BQ].any(1)&(headW[BQ]<.97).any(1);FACES[key]=BQ[near]
        q=FACES[key];used,inv=np.unique(q,return_inverse=True);inv=inv.reshape(q.shape)
        # cylindrical coordinates: u wraps the wearer, v is height
        z0=jp[BI['spine_02']][2];pp=P[used]*S
        if uvkind=='torso':u=np.arctan2(pp[:,0],pp[:,2]-z0)/(2*np.pi)
        else:
            lc=np.abs(jp[BI['thigh_l']]);u=np.abs(np.arctan2(pp[:,2]-lc[2],np.abs(pp[:,0])-lc[0]))/np.pi
        uv=np.c_[u,(pp[:,1]-hemy[key])/(topy-hemy[key]) if uvkind=='torso' else pp[:,1]/topy]
        # duplicate the back seam
        if uvkind=='torso':
            uu=u[inv];wrap=(uu.max(1)-uu.min(1))>.5
            if key in WRAP:wrap=WRAP[key]
            else:WRAP[key]=wrap
            ex={};P2=list(used);U=list(map(list,uv));Q=inv.copy()
            for f in np.where(wrap)[0]:
                for c in range(4):
                    a=inv[f,c]
                    if x0[used[a]]<1e-4:
                        if a not in ex:ex[a]=len(P2);P2.append(used[a]);U.append([u[a]+(1 if u[a]<0 else 0),uv[a,1]])
                        Q[f,c]=ex[a]
            used2=np.array(P2);uv=np.array(U);inv=Q
        else:used2=used
        nr=normals(P[used],np.concatenate([np.searchsorted(used,used2[inv])[:,[0,1,2]],np.searchsorted(used,used2[inv])[:,[0,2,3]]]))
        sk=key
        emit(key,sk,P[used2],inv,uv,W[used2],ownuv=True,edge=E[used2],nrm=nr[np.searchsorted(used,used2)])
    if ath:
        garment('jersey',J2,'torso');garment('shorts',SH,'legs');garment('tee',TE,'torso');garment('pants',PA,'legs')
    if male or name=='maryam':
        garment('robe',RB,'torso');a=skirt(v,J,RB[0],bot=.05 if male else .012,flare=.14 if male else .24);emit('skirt','skirt',a[0],a[1],a[2],a[3])
    for k in (['band','kumma','massar'] if male else ['hijab']):
        a=headshell(v,J,k,hairv=proxy(v,sp['hair'])[0] if k=='band' and sp['hair'] else None);emit(k,k+('' if k!='hijab' else ''),a[0],a[1],a[2],a[3],edge=a[4])
    def prox(key,path,skey):
        a=proxy(v,path);mor=[proxy(variants[m],path)[0] for m in MORPH] if key in('eyes','brow','teeth','lash') else None
        emit(key,skey,a[0],a[1],a[2],a[3],morph=mor)
    prox('eyes',eye,'eyes');prox('brow','eyebrows/'+sp['brow'],sp['brow']);teeth(v,variants,emit);prox('lash','eyelashes/eyelashes0'+('1' if not male else '2'),'lash'+('f' if not male else 'm'))
    if sp['hair']:prox('hair',sp['hair'],sp['hair'].split('/')[1])
    prox('shoes','clothes/shoes05','shoes05')
    man['chars'][name]={'parts':parts,'joints':np.round(J*S,5).ravel().tolist(),'skin':sp['skin'],'height':round(float(p[:,1].max()),3),'hair':sp['hair'] and sp['hair'].split('/')[1],'brow':sp['brow']}
    print(name,'h=%.2f'%p[:,1].max(),size//1024,'KB')
for n_,s_ in CAST.items():build(n_,s_)
open(OUT+'/cast.bin','wb').write(b''.join(chunks));json.dump(man,open(OUT+'/cast.json','w'),separators=(',',':'))
# ---------- textures. The skin under the kit is flattened, only exposed regions keep detail
for k,f,q in(('a','young_african_male',1024),('c','young_caucasian_male2',1024),('o','old_caucasian_male',1024),('f','young_caucasian_female',1024)):
    im=Image.open(HG+f'skins/{f}.jpg').convert('RGB').resize((q,q),Image.LANCZOS);im.save(OUT+f'/skin_{k}.webp',quality=82)
for h in('short01','short02','short04','afro01'):Image.open(HG+f'proxies/hair/{h}.webp').resize((1024,1024),Image.LANCZOS).save(OUT+f'/{h}.webp',quality=78)
for b in sorted({s['brow'] for s in CAST.values()}):Image.open(HG+f'proxies/eyebrows/{b}.webp').resize((256,256)).save(OUT+f'/{b}.webp',quality=80)
for l,k in(('1','lashf'),('2','lashm')):Image.open(HG+f'proxies/eyelashes/eyelashes0{l}.webp').resize((256,256)).save(OUT+f'/{k}.webp',quality=80)
0 and Image.open(HG+'').convert('RGB').resize((256,256)).save(OUT+'/teeth.webp',quality=80)
im=np.asarray(Image.open(HG+'proxies/clothes/shoes05.webp').convert('RGB')).astype(float);g_=im@np.array([.35,.4,.25]);sat=im.max(2)-im.min(2)
out=np.stack([g_]*3,2)*1.08;Image.fromarray(np.clip(out,0,255).astype('u1')).resize((512,512)).save(OUT+'/shoes05.webp',quality=82)
import zlib;print(size,len(gzip.compress(b''.join(chunks),9)))
Image.open(HG+'textures/eye_brown.png').convert('RGBA').resize((512,512),Image.LANCZOS).save(OUT+'/eye.webp',quality=85)
