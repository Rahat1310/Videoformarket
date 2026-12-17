import {BakedArt} from '../three/BakedArt';
export const Camera=({shutter=0,assembly=1}:{ringRotation?:number;shutter?:number;assembly?:number})=><BakedArt kind="camera" p={assembly} shutter={shutter}/>;
