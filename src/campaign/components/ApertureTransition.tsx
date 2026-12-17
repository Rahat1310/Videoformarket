import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {colors as c} from '../styles/colors';

/** Six-blade iris. Its center matches the outgoing illustrated lens. */
export const ApertureTransition = () => {
  const frame=useCurrentFrame();
  if(frame>18)return null;
  const radius=interpolate(frame,[0,18],[0,1600],{easing:Easing.bezier(.65,0,.2,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const angle=interpolate(frame,[0,18],[-.2,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const vertices=Array.from({length:6},(_,i)=>{const a=i*Math.PI/3-Math.PI/2+angle;return [540+Math.cos(a)*radius,960+Math.sin(a)*radius];});
  return <svg width="1080" height="1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
    <defs><mask id="iris-opening"><rect width="1080" height="1920" fill="white"/><polygon points={vertices.map(p=>p.join(',')).join(' ')} fill="black"/></mask></defs>
    <g mask="url(#iris-opening)">
      <rect width="1080" height="1920" fill={c.navy}/>
      {vertices.map(([x,y],i)=>{const a=i*Math.PI/3+angle+.18;return <path key={i} d={`M${x} ${y}L${540+Math.cos(a)*2200} ${960+Math.sin(a)*2200}`} stroke="#597085" strokeWidth="2" opacity=".26"/>;})}
    </g>
  </svg>;
};
