#define UNICODE
#include <windows.h>
#include <shellapi.h>
int WINAPI WinMain(HINSTANCE instance,HINSTANCE prev,LPSTR args,int show) {
 static WCHAR file[32768];
 DWORD n=GetModuleFileNameW(NULL,file,32768);
 if(n>0 && n<32755) {
  while(n && file[n-1]!=L'\\')n--;
  lstrcpyW(file+n,L"index.html");
  if(GetFileAttributesW(file)!=INVALID_FILE_ATTRIBUTES &&
      (INT_PTR)ShellExecuteW(NULL,L"open",file,NULL,NULL,SW_SHOWMAXIMIZED)>32)return 0;
 }
 MessageBoxW(NULL,L"Extract all files together, then open index.html in Edge or Chrome.",L"Above the Rim",MB_OK|MB_ICONINFORMATION);
 return 1;
}
