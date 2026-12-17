import {Easing, interpolate, spring} from 'remotion';

export const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
export const out = Easing.bezier(.16, 1, .3, 1);
export const inOut = Easing.bezier(.65, 0, .25, 1);
export const progress = (frame:number, start:number, end:number) => interpolate(frame,[start,end],[0,1],{...clamp,easing:out});
export const physical = (frame:number, start:number, fps:number, damping=18) => spring({frame:frame-start,fps,config:{damping,stiffness:155,mass:.72}});
