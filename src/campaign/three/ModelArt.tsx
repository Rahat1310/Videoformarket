import {useMemo} from 'react';
import type {ReactNode} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {Easing,interpolate,useCurrentFrame} from 'remotion';
import {CatmullRomCurve3,ExtrudeGeometry,Shape,Vector3,PCFShadowMap} from 'three';
import {clamp,progress} from '../styles/motion';

type V3=[number,number,number];
const navy='#081D3A', red='#E82332', cream='#FAF8F3', peach='#FFD8C5',gold='#E6AC3D';

/** Rounded, bevelled solid geometry, rather than SVG depth or CSS shadows. */
const Solid=({size,at=[0,0,0],color=cream,rotation=[0,0,0],metal=.05}:{size:V3;at?:V3;color?:string;rotation?:V3;metal?:number})=>{
  const [w,h,d]=size;
  const geometry=useMemo(()=>{
    const r=Math.min(w,h,d)*.2;
    const x=-w/2,y=-h/2,s=new Shape();
    s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);
    s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
    s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);
    s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
    const g=new ExtrudeGeometry(s,{depth:Math.max(.005,d-r*2),bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:r*.45,bevelThickness:r,curveSegments:8});
    g.translate(0,0,-(d-r*2)/2);return g;
  },[w,h,d]);
  return <mesh geometry={geometry} position={at} rotation={rotation} castShadow receiveShadow><meshPhysicalMaterial color={color} roughness={.32} metalness={metal} clearcoat={.28}/></mesh>;
};
const Ball=({at,r=.1,color=red}:{at:V3;r?:number;color?:string})=><mesh position={at} castShadow><sphereGeometry args={[r,20,16]}/><meshStandardMaterial color={color} roughness={.28} metalness={.1}/></mesh>;
const Rod=({points,color=red,r=.025}:{points:V3[];color?:string;r?:number})=>{
  const curve=useMemo(()=>new CatmullRomCurve3(points.map(p=>new Vector3(...p))),[points]);
  return <mesh castShadow><tubeGeometry args={[curve,48,r,8,false]}/><meshStandardMaterial color={color} roughness={.3}/></mesh>;
};
const Cylinder=({at,r,depth,color,rotation=[Math.PI/2,0,0],metal=.1}:{at:V3;r:number;depth:number;color:string;rotation?:V3;metal?:number})=><mesh position={at} rotation={rotation} castShadow receiveShadow><cylinderGeometry args={[r,r,depth,64]}/><meshPhysicalMaterial color={color} metalness={metal} roughness={.28} clearcoat={.3}/></mesh>;

export const CameraModel=({assembly=1,shutter=0,ringRotation=0}:{assembly?:number;shutter?:number;ringRotation?:number})=><group position={[-.08,.02,-.55]}>
  <Solid size={[3.22,1.88,.88]} at={[0,0,0]}/>
  <Solid size={[3.25,.68,.91]} at={[0,-.13,.02]} color={navy}/>
  <Solid size={[.7,1.7,.94]} at={[-1.32,-.03,.06]} color={navy}/>
  <Solid size={[1,.43,.66]} at={[-.05,1.08,-.04]}/>
  <Solid size={[.6,.25,.55]} at={[-.05,1.32,-.04]} color={navy}/>
  <Solid size={[.52,.2,.48]} at={[1.03,1.02,0]} color={red}/>
  <Solid size={[.45,.25,.05]} at={[1.11,.56,.49]} color={gold}/>
  <group position={[.08,-.02,(1-assembly)*1.2]} rotation={[0,0,ringRotation*Math.PI/180]}>
    <Cylinder at={[0,0,.57]} r={1.02} depth={.35} color="#B6C2C7" metal={.8}/>
    <Cylinder at={[0,0,.83]} r={.9} depth={.46} color={navy}/>
    <Cylinder at={[0,0,1.1]} r={.79} depth={.12} color="#556C7D" metal={.75}/>
    <Cylinder at={[0,0,1.2]} r={.7} depth={.14} color="#102A40"/>
    {[.9,.8,.69].map((r,i)=><mesh key={r} position={[0,0,.99+i*.105]}><torusGeometry args={[r,.018,8,72]}/><meshStandardMaterial color={i===1?'#A6BBC2':'#637B8C'} metalness={.75} roughness={.25}/></mesh>)}
    <Cylinder at={[0,0,1.29]} r={.48*(1-shutter)+.02} depth={.02} color="#020914"/>
    {Array.from({length:6},(_,i)=><group key={i} rotation={[0,0,i*Math.PI/3+.25]}><Solid size={[.56,.27,.015]} at={[.39*(1-shutter)+.03,.17,1.31]} color="#3B5265" rotation={[0,0,-.35]}/></group>)}
    <mesh position={[-.23,.29,1.34]} rotation={[0,0,-.55]} scale={[1,.34,1]}><circleGeometry args={[.16,32]}/><meshBasicMaterial color="#CBDDE3" transparent opacity={.65}/></mesh>
  </group>
  <Ball at={[1.28,.28,.51]} r={.055}/>
</group>;

const StoreModel=({p}:{p:number})=><group rotation={[.02,-.22,0]}>
  <Solid size={[3.65,.18,1.8]} at={[0,-1.43,0]} color={peach}/>
  <Solid size={[3.15,2.42,.64]} at={[0,-.13,-.25]}/>
  <Solid size={[1.24,1.42,.08]} at={[-.64,-.43,.13]} color={navy}/>
  <Solid size={[1.05,1.42,.08]} at={[.66,-.43,.13]} color="#A6C4CF"/>
  <Solid size={[.06,1.45,.1]} at={[.64,-.43,.2]}/>
  <Solid size={[1.07,.06,.1]} at={[.65,-.4,.2]}/>
  <Solid size={[.12,.12,.13]} at={[-.23,-.45,.22]} color={gold}/>
  <group position={[0,1.06,-.05]} scale={[1,Math.max(.015,p),1]}>
    {Array.from({length:8},(_,i)=><group key={i}><Solid size={[.43,.16,1.18]} at={[-1.51+i*.43,-.12,.39]} rotation={[.2,0,0]} color={i%2?cream:red}/><Cylinder at={[-1.51+i*.43,-.24,.98]} r={.12} depth={.43} rotation={[0,0,Math.PI/2]} color={i%2?cream:red}/></group>)}
    <Solid size={[3.55,.26,.14]} at={[0,.08,-.07]} color={navy}/>
  </group>
  <group position={[-1.24,-.94+(1-p)*2,1.02]} rotation={[0,.25,-.08]}>
    <Solid size={[.65,.65,.64]} color={gold}/><Solid size={[.13,.66,.66]} color={cream}/>
  </group>
  <group position={[1.56,-.68,.95]} scale={Math.max(.001,p)}>
    <Rod points={[[-.5,.48,0],[-.35,-.14,0],[.4,-.14,0],[.55,.45,0],[-.5,.48,0]]} r={.038}/>
    <Rod points={[[-.5,.48,0],[-.63,.7,0],[-.82,.7,0]]} r={.04}/>
    {[-.2,.35].map(x=><Cylinder key={x} at={[x,-.34,0]} r={.11} depth={.12} color={navy}/>)}
  </group>
  <group position={[1.55,1.12,1.4]} scale={Math.max(.001,Math.min(1,(p-.65)/.35))} rotation={[0,0,-.08]}><Solid size={[.7,.58,.12]} color={navy}/><Rod points={[[-.19,0,.1],[-.04,-.13,.1],[.21,.16,.1]]} color={cream} r={.032}/></group>
</group>;

const DataModel=({p}:{p:number})=>{
  const heights=[.7,1.12,1.62,2.25];
  const phases=heights.map((_,i)=>Math.max(.005,Math.min(1,(p-i*.08)/(1-i*.08))));
  const nodes:V3[]=heights.map((h,i)=>[-1.32+i*.85,-1.2+h*phases[i],.66]);
  return <group rotation={[0,-.25,0]}>
    <Solid size={[4.6,.18,2.1]} at={[0,-1.44,0]} color="#D7E4E6"/>
    <Solid size={[4.45,3.08,.25]} at={[0,.12,-.47]} color={navy}/>
    {[0,1,2,3].map(i=><Solid key={i} size={[3.96,.012,.012]} at={[0,-.9+i*.63,-.31]} color="#28445D"/>)}
    {heights.map((h,i)=><Solid key={i} size={[.52,Math.max(.015,h*phases[i]),.68]} at={[-1.32+i*.85,-1.32+h*phases[i]/2,.12]} color={i===3?red:i===2?'#99B6C0':'#D9E6E4'}/>)}
    <Rod points={nodes} r={.045} color="#FF826A"/>
    {nodes.map((at,i)=><Ball key={i} at={at} r={.095} color={cream}/>)}
    <group position={[-2.1,1,.1]} scale={Math.max(.01,p)}><Ball at={[0,0,0]} r={.16} color={gold}/><Ball at={[.45,.3,0]} r={.1} color={red}/><Ball at={[.7,-.2,0]} r={.09} color={cream}/><Rod points={[[0,0,0],[.45,.3,0],[.7,-.2,0],[0,0,0]]} color="#A6C4CF" r={.02}/></group>
  </group>;
};

const RoomModel=({p,interior=false}:{p:number;interior?:boolean})=>{
  const walls=Math.max(.005,Math.min(1,(p-.05)/.35)),bed=Math.max(.005,Math.min(1,(p-.2)/.35)),desk=Math.max(.005,Math.min(1,(p-.43)/.3));
  return <group position={[0,-.2,0]}>
    <Solid size={[5,.23,3.8]} at={[0,-1.4,0]} color={interior?'#D7B188':'#DBBBA0'}/>
    {Array.from({length:9},(_,i)=><Solid key={i} size={[.015,.012,3.62]} at={[-2.2+i*.55,-1.27,0]} color="#BE9B7B"/>)}
    <Solid size={[5,2.75*walls,.16]} at={[0,-1.3+1.375*walls,-1.83]} color={cream}/>
    <Solid size={[.16,2.75*walls,3.8]} at={[-2.45,-1.3+1.375*walls,0]} color={peach}/>
    <group scale={[walls,walls,walls]} position={[.84,.35,-1.7]}>
      <Solid size={[1.68,1.27,.1]} color="#A8D0DA"/><Solid size={[1.8,.1,.18]} at={[0,-.67,.02]}/><Solid size={[.06,1.3,.15]} at={[0,0,.07]}/><Solid size={[1.68,.06,.15]} at={[0,0,.07]}/>
      <Solid size={[.72,.06,.015]} at={[-.33,.42,.11]} rotation={[0,0,.5]} color="#E8F4F0"/>
    </group>
    {interior?<group position={[-1.28,-.65,.35]} scale={bed}>
      <Solid size={[1.63,.42,2.65]} color={navy}/><Solid size={[.36,.83,2.75]} at={[-.73,.23,0]} color={navy}/><Solid size={[1.5,.35,.95]} at={[.05,.4,-.74]} color="#314C62"/><Solid size={[1.5,.35,.95]} at={[.05,.4,.55]} color="#314C62"/>
      <Solid size={[.57,.5,.5]} at={[.3,.75,-.7]} color={red} rotation={[0,0,-.15]}/>
    </group>:<group position={[-1.28,-.84,.25+(1-bed)*3]} scale={[1,bed,1]}>
      <Solid size={[1.6,.42,2.85]} color="#A7BCC0"/><Solid size={[1.65,.26,2.9]} at={[0,.26,0]}/><Solid size={[1.65,.12,1.98]} at={[0,.44,.44]} color={navy}/><Solid size={[1.25,.22,.53]} at={[0,.48,-.98]}/><Solid size={[1.7,1.2,.18]} at={[0,.36,-1.44]} color={peach}/>
    </group>}
    <group position={[1.17,-.35,-.4]} scale={[desk,desk,desk]}>
      <Solid size={[1.65,.14,1.02]} color={cream}/>
      {[-.68,.68].map(x=><Solid key={x} size={[.09,.88,.09]} at={[x,-.47,.35]} color={navy}/>)}
      <Solid size={[.72,.045,.49]} at={[-.15,.13,.02]} color="#A8BCC5"/><Solid size={[.72,.49,.055]} at={[-.15,.38,-.2]} color={navy} rotation={[-.12,0,0]}/>
      {[0,1,2].map(i=><Solid key={i} size={[.34,.09,.4]} at={[.59,.14+i*.1,-.1]} color={[peach,red,gold][i]}/>)}
      <Cylinder at={[-.58,.1,-.28]} r={.17} depth={.06} rotation={[0,0,0]} color={gold}/><Rod points={[[-.58,.14,-.28],[-.58,.75,-.28],[-.33,.84,-.28]]} color={gold} r={.025}/><mesh position={[-.31,.76,-.28]}><coneGeometry args={[.2,.22,32]}/><meshStandardMaterial color={gold} emissive={gold} emissiveIntensity={p>.85?.18:0}/></mesh>
      <Solid size={[.65,.14,.58]} at={[.15,-.57,1.03]} color={red}/><Solid size={[.65,.55,.12]} at={[.15,-.27,1.29]} color={red}/>
    </group>
    {interior&&<group position={[.65,-.9,.9]} scale={desk}><Cylinder at={[0,0,0]} r={.63} depth={.12} rotation={[0,0,0]} color={gold}/><Cylinder at={[0,-.2,0]} r={.12} depth={.4} rotation={[0,0,0]} color={navy}/><Solid size={[.32,.045,.42]} at={[0,.1,0]} color={red}/></group>}
  </group>;
};

const WorkstationModel=({p}:{p:number})=><group rotation={[.12,-.32,0]}>
  <Solid size={[5.4,.18,2.7]} at={[0,-1.66,0]} color={peach}/>
  <Solid size={[1.45,.13,.88]} at={[0,-1.44,0]} color="#AABBC1" metal={.7}/>
  <Solid size={[.26,1.1,.19]} at={[0,-.95,-.15]} color="#AABBC1" metal={.7}/>
  <group position={[0,.35+(1-p)*1.2,-.17]} rotation={[(1-p)*-.3,0,0]}>
    <Solid size={[4.3,2.65,.3]} color={cream}/><Solid size={[4.04,2.27,.04]} at={[0,.09,.19]} color={navy}/>
    <Solid size={[2.03,1.32,.035]} at={[-.81,.23,.23]} color="#EEC4AE"/>
    <Ball at={[-1.3,.48,.27]} r={.26} color={gold}/><Solid size={[1.66,.38,.04]} at={[-.84,-.19,.27]} rotation={[0,0,.12]} color="#668B9A"/>
    {[0,1,2,3].map(i=><Solid key={i} size={[.26,.26+i*.19,.04]} at={[.54+i*.32,.45+i*.09,.25]} color={i===3?red:'#91B3BD'}/>)}
    <Solid size={[3.65,.14,.04]} at={[0,-.87,.24]} color="#304D67"/>
    {[0,1,2,3,4].map(i=><Solid key={i} size={[.51,.1,.02]} at={[-1.47+i*.67,-.87,.28]} color={i%2?peach:red}/>)}
  </group>
  <group position={[-.25,-1.43,1.03]} rotation={[-.05,0,0]}><Solid size={[2.7,.12,.73]} color="#CBD4D5"/>{Array.from({length:24},(_,i)=><Solid key={i} size={[.25,.04,.16]} at={[-1.13+(i%8)*.32,.09,-.21+Math.floor(i/8)*.2]}/>)}</group>
  <Solid size={[.35,.18,.59]} at={[1.7,-1.41,1.08]} color={cream}/>
</group>;

const Lights=()=> <><ambientLight intensity={.9}/><hemisphereLight args={['#FFFAEF','#617184',1.5]}/><directionalLight position={[-4,7,9]} intensity={4} castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-bias={-.0005} shadow-normalBias={.035} shadow-radius={3}/><directionalLight position={[5,3,-3]} intensity={2.1} color="#E4F2FF"/></>;
export type ModelKind='camera'|'store'|'data'|'interior'|'dorm'|'workstation';
export const ModelArt=({kind,p=1,shutter=0,ringRotation=0}:{kind:ModelKind;p?:number;shutter?:number;ringRotation?:number})=>{
  const frame=useCurrentFrame();
  const room=kind==='dorm'||kind==='interior';
  const width=700,height=room?590:540;
  const world=room?8:kind==='camera'?4.8:kind==='store'?5.3:6.4;
  const child:ReactNode=kind==='camera'?<group rotation={[.14,-.25+Math.sin(frame/65)*.025,0]}><CameraModel assembly={p} shutter={shutter} ringRotation={ringRotation}/></group>:kind==='store'?<StoreModel p={p}/>:kind==='data'?<DataModel p={p}/>:room?<RoomModel p={p} interior={kind==='interior'}/>:<WorkstationModel p={p}/>;
  return <div className="model-art" style={{width:'100%',height:'100%',position:'relative'}}><style>{'.model-art canvas {width:100% !important;height:100% !important;display:block;}'}</style><ThreeCanvas width={width} height={height} style={{width:'100%',height:'100%'}} orthographic camera={{position:room?[7,5.7,8]:[0,.3,15],zoom:width/world,near:.1,far:200}} dpr={1.25} shadows gl={{alpha:true,antialias:true,preserveDrawingBuffer:true}} onCreated={({gl,camera})=>{camera.lookAt(0,0,0);camera.updateProjectionMatrix();gl.shadowMap.type=PCFShadowMap;}}>
    <Lights/>{child}
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,room?-1.75:-1.8,0]} receiveShadow><planeGeometry args={[200,200]}/><shadowMaterial transparent opacity={.09}/></mesh>
  </ThreeCanvas></div>;
};

/** A full-resolution camera model flies into the optical centre, avoiding a magnified bitmap. */
export const CameraJourney=()=>{
  const f=useCurrentFrame(),fly=interpolate(f,[89,116],[0,1],{...clamp,easing:Easing.bezier(.68,0,.35,1)}),entry=progress(f,13,29);
  const scale=Math.exp(interpolate(f,[0,13,29,83,89,116],[.61,.61,.72,.72,.69,16.56].map(Math.log),{...clamp,easing:Easing.bezier(.68,0,.35,1)}));
  return <div style={{position:'absolute',inset:0,pointerEvents:'none',opacity:progress(f,13,18)}}><ThreeCanvas width={1080} height={1920} orthographic camera={{position:[0,0,100],zoom:100,near:.1,far:250}} dpr={1} gl={{alpha:true,antialias:true,preserveDrawingBuffer:true}}><Lights/><group position={[-3.49*(1-fly)-(1-entry),-4.41*(1-fly)-(1-entry)*.55,0]} scale={scale} rotation={[.14*(1-fly),-.25*(1-fly),(-12-15*(1-entry))*(1-fly)*Math.PI/180]}><CameraModel shutter={interpolate(f,[109,115],[0,1],clamp)} ringRotation={interpolate(f,[80,110],[0,34],clamp)}/></group></ThreeCanvas></div>;
};
