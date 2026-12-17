import {AbsoluteFill,useCurrentFrame} from 'remotion';
import {ModelArt} from './ModelArt';
import type {ModelKind} from './ModelArt';

export const ModelBake=({kind='camera',shutterPass=false}:{kind?:ModelKind;shutterPass?:boolean})=>{
  const f=useCurrentFrame();
  return <AbsoluteFill><ModelArt kind={kind} p={shutterPass?1:f/30} shutter={shutterPass?f/12:0} ringRotation={shutterPass?0:-35*(1-f/30)}/></AbsoluteFill>;
};
