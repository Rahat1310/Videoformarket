import {useCurrentFrame} from 'remotion';
import {progress} from '../styles/motion';
import {colors as c} from '../styles/colors';

/** Normalized path length makes drawing deterministic for any authored path. */
export const DrawSVG = ({d,start=0,end=20,width=6,color=c.red}: {d:string;start?:number;end?:number;width?:number;color?:string}) => {
  const frame = useCurrentFrame();
  return <svg width="1080" height="1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-progress(frame,start,end)}/>
  </svg>;
};
