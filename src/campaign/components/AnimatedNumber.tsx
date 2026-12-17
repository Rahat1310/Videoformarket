import {interpolate,useCurrentFrame} from 'remotion';
import {clamp,out} from '../styles/motion';

export const AnimatedNumber=({value,start=0,size=260,color='#FAF8F3'}:{value:number;start?:number;size?:number;color?:string})=>{
  const frame=useCurrentFrame();
  const formatted=value.toLocaleString('en-US');
  return <div style={{display:'flex',alignItems:'flex-start',height:size*1.25,fontSize:size,fontWeight:800,color,letterSpacing:-size*.045,fontVariantNumeric:'tabular-nums',lineHeight:1.15,textShadow:'0 3px 0 #C9BAA140, 0 7px 0 #081D3A12, 0 22px 22px #00000016'}}>
    {[...formatted].map((char,i)=>{
      if(char===',')return <div key={i} style={{width:size*.22}}>,</div>;
      const digit=Number(char),end=20+digit;
      const offset=interpolate(frame,[start+i*2,start+22+i*2],[0,end],{...clamp,easing:out});
      return <div key={i} style={{height:size*1.15,width:size*.68,overflow:'hidden'}}><div style={{translate:`0px ${-offset*size*1.15}px`}}>{Array.from({length:30},(_,n)=><div key={n} style={{height:size*1.15}}>{n%10}</div>)}</div></div>;
    })}
  </div>;
};
