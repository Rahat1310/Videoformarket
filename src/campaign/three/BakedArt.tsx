import {CanvasImage,interpolate,staticFile,useCurrentFrame} from 'remotion';
import type {ModelKind} from './ModelArt';
import {clamp,out} from '../styles/motion';

/** Transparent 3D passes, baked from the editable ModelArt meshes at production resolution. */
export const BakedArt=({kind,p=1,shutter=0}:{kind:ModelKind;p?:number;shutter?:number})=>{
  const pose=kind==='camera'&&shutter>0?`shutter-${String(Math.round(shutter*12)).padStart(3,'0')}`:`pose-${String(Math.round(Math.max(0,Math.min(1,p))*30)).padStart(3,'0')}`;
  return <CanvasImage src={staticFile(`campaign/3d/${kind}/${pose}.png`)} style={{width:'100%',height:'100%',objectFit:'contain'}}/>;
};
export const BakedCameraJourney=()=>{
  const f=useCurrentFrame();
  if(f>=90)return <><CanvasImage src={staticFile(`campaign/3d/journey/frame-${String(f).padStart(3,'0')}.png`)} style={{position:'absolute',inset:0,width:1080,height:1920}}/><div style={{position:'absolute',inset:0,background:'#081D3A',opacity:interpolate(f,[112,115],[0,1],clamp)}}/></>;
  return <div style={{position:'absolute',inset:0,transformOrigin:'191px 1401px',
    translate:interpolate(f,[0,13,29],['-100px 55px','-100px 55px','0px 0px'],{...clamp,easing:out}),
    rotate:interpolate(f,[0,13,29],['-15deg','-15deg','0deg'],{...clamp,easing:out}),
    scale:interpolate(f,[0,13,29,83,89],[.85,.85,1,1,.69/.72],{...clamp,easing:out}),
    opacity:interpolate(f,[13,18],[0,1],clamp),
  }}><CanvasImage src={staticFile('campaign/3d/journey/frame-083.png')} style={{width:1080,height:1920}}/></div>;
};
