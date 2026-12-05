// نسخة مصغّرة من Babylon.js 7.54.3 فيها ما تستعمله اللعبة فقط (ومحمّل glTF معها)، تُبنى بـ esbuild إلى vendor/babylon.js:
//   npm run babylon        (devDependencies: @babylonjs/core، @babylonjs/loaders، esbuild)
// تكشف window.BABYLON كما في نسخة Babylon الكاملة، فلا يتغيّر شيء في كود اللعبة.
import {Engine} from '@babylonjs/core/Engines/engine.js';
import {Scene} from '@babylonjs/core/scene.js';
import {Vector3,Matrix,Quaternion,Vector2,Vector4} from '@babylonjs/core/Maths/math.vector.js';
import {Viewport} from '@babylonjs/core/Maths/math.viewport.js';
import {Color3,Color4} from '@babylonjs/core/Maths/math.color.js';
import {Axis,Space} from '@babylonjs/core/Maths/math.axis.js';
import {TransformNode} from '@babylonjs/core/Meshes/transformNode.js';
import {Mesh} from '@babylonjs/core/Meshes/mesh.js';
import {VertexData} from '@babylonjs/core/Meshes/mesh.vertexData.js';
import {VertexBuffer} from '@babylonjs/core/Buffers/buffer.js';
import {MeshBuilder} from '@babylonjs/core/Meshes/meshBuilder.js';
import {StandardMaterial} from '@babylonjs/core/Materials/standardMaterial.js';
import {Material} from '@babylonjs/core/Materials/material.js';
import {MaterialPluginBase} from '@babylonjs/core/Materials/materialPluginBase.js';
import {ShaderMaterial} from '@babylonjs/core/Materials/shaderMaterial.js';
import {Effect} from '@babylonjs/core/Materials/effect.js';
import {FresnelParameters} from '@babylonjs/core/Materials/fresnelParameters.js';
import {ImageProcessingConfiguration} from '@babylonjs/core/Materials/imageProcessingConfiguration.js';
import {ColorCurves} from '@babylonjs/core/Materials/colorCurves.js';
import {Texture} from '@babylonjs/core/Materials/Textures/texture.js';
import {DynamicTexture} from '@babylonjs/core/Materials/Textures/dynamicTexture.js';
import {RenderTargetTexture} from '@babylonjs/core/Materials/Textures/renderTargetTexture.js';
import {ParticleSystem} from '@babylonjs/core/Particles/particleSystem.js';
import {ShadowGenerator} from '@babylonjs/core/Lights/Shadows/shadowGenerator.js';
import {PointLight} from '@babylonjs/core/Lights/pointLight.js';
import {HemisphericLight} from '@babylonjs/core/Lights/hemisphericLight.js';
import {DirectionalLight} from '@babylonjs/core/Lights/directionalLight.js';
import {FreeCamera} from '@babylonjs/core/Cameras/freeCamera.js';
import {Camera} from '@babylonjs/core/Cameras/camera.js';
import {ReflectionProbe} from '@babylonjs/core/Probes/reflectionProbe.js';
import {PostProcess} from '@babylonjs/core/PostProcesses/postProcess.js';
import {SSAO2RenderingPipeline} from '@babylonjs/core/PostProcesses/RenderPipeline/Pipelines/ssao2RenderingPipeline.js';
import {DefaultRenderingPipeline} from '@babylonjs/core/PostProcesses/RenderPipeline/Pipelines/defaultRenderingPipeline.js';
import {SceneLoader} from '@babylonjs/core/Loading/sceneLoader.js';
import {MeshoptCompression} from '@babylonjs/core/Meshes/Compression/meshoptCompression.js';
import {SceneInstrumentation} from '@babylonjs/core/Instrumentation/sceneInstrumentation.js';
import {AnimationGroup} from '@babylonjs/core/Animations/animationGroup.js';
import {Animation} from '@babylonjs/core/Animations/animation.js';
import {Tools} from '@babylonjs/core/Misc/tools.js';
// scene components and other side effects the full build registers
import '@babylonjs/core/Lights/Shadows/shadowGeneratorSceneComponent.js';
import '@babylonjs/core/Particles/particleSystemComponent.js';
import '@babylonjs/core/Rendering/geometryBufferRendererSceneComponent.js';
import '@babylonjs/core/Rendering/depthRendererSceneComponent.js';
import '@babylonjs/core/Rendering/prePassRendererSceneComponent.js';
import '@babylonjs/core/PostProcesses/RenderPipeline/postProcessRenderPipelineManagerSceneComponent.js';
import '@babylonjs/core/Probes/reflectionProbe.js';
import '@babylonjs/core/Animations/animatable.js';
import '@babylonjs/core/Bones/skeleton.js';
import '@babylonjs/core/Meshes/instancedMesh.js';
import '@babylonjs/core/Materials/PBR/pbrMaterial.js';
import '@babylonjs/core/Engines/Extensions/engine.dynamicTexture.js';
import '@babylonjs/core/Engines/Extensions/engine.renderTarget.js';
import '@babylonjs/core/Engines/Extensions/engine.renderTargetCube.js';
import '@babylonjs/core/Engines/Extensions/engine.multiRender.js';
import '@babylonjs/core/Engines/Extensions/engine.cubeTexture.js';
import '@babylonjs/core/Culling/ray.js';
import '@babylonjs/core/Misc/screenshotTools.js';
import '@babylonjs/core/Collisions/collisionCoordinator.js';
import '@babylonjs/loaders/glTF/2.0/index.js';
const BABYLON={Engine,Scene,Vector2,Vector3,Vector4,Viewport,Matrix,Quaternion,Color3,Color4,Axis,Space,TransformNode,Mesh,VertexData,VertexBuffer,MeshBuilder,
  StandardMaterial,Material,MaterialPluginBase,ShaderMaterial,Effect,FresnelParameters,ImageProcessingConfiguration,ColorCurves,Texture,DynamicTexture,RenderTargetTexture,
  ParticleSystem,ShadowGenerator,PointLight,HemisphericLight,DirectionalLight,FreeCamera,Camera,ReflectionProbe,PostProcess,SSAO2RenderingPipeline,DefaultRenderingPipeline,
  SceneLoader,MeshoptCompression,SceneInstrumentation,AnimationGroup,Animation,Tools};
window.BABYLON=BABYLON;
