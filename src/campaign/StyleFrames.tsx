import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, CanvasImage, Interactive, staticFile} from 'remotion';
import {EditorialBackground} from './components/EditorialBackground';
import {BrandLogo} from './components/BrandLogo';
import {Camera} from './illustrations/Camera';
import {ShoppingStore} from './illustrations/ShoppingStore';
import {DataVisualization} from './illustrations/DataVisualization';
import {InteriorRoom} from './illustrations/InteriorRoom';
import {Certificate} from './illustrations/Certificate';
import {TravelMap} from './illustrations/TravelMap';
import {colors as c} from './styles/colors';
import {fonts} from './styles/typography';
import {campaign} from './data/campaign';

const Frame = ({children, dark=false, grid=false}: {children:ReactNode; dark?:boolean; grid?:boolean}) => <AbsoluteFill style={{fontFamily:fonts.headline, color:dark?c.ivory:c.navy, overflow:'hidden'}}><EditorialBackground dark={dark} grid={grid}/>{children}</AbsoluteFill>;
const TextInner = ({children, style}: {children:ReactNode; style:CSSProperties}) => <div style={{position:'absolute', margin:0, ...style}}>{children}</div>;
const Text = Interactive.create({Component:TextInner, layout:'none', schema:{...Interactive.textSchema, ...Interactive.childrenSchema}});
const Label = ({children,x=88,y,color=c.inkSoft}: {children:ReactNode;x?:number;y:number;color?:string}) => <div style={{position:'absolute',left:x,top:y,fontFamily:fonts.body,fontSize:25,fontWeight:600,letterSpacing:3.6,lineHeight:1.3,color}}>{children}</div>;
const Footer = ({index,dark=false}: {index:string;dark?:boolean}) => <>
  <div style={{position:'absolute',left:88,right:88,top:1742,height:1,backgroundColor:dark?'#526073':c.rule}}/>
  <Label y={1770} color={dark?'#9BA7B6':c.inkSoft}>STUDY ABROAD CONSULTANT</Label>
  <Label x={860} y={1770} color={dark?'#9BA7B6':c.inkSoft}>{index} / 10</Label>
</>;
const Journey = ({d, width=6, color=c.red}: {d:string;width?:number;color?:string}) => <svg width="1080" height="1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}><path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"/></svg>;

export const HookStyleFrame = () => <Frame>
  <Label y={177}>YOUR NEXT CHAPTER STARTS HERE</Label>
  <Text name="After SSC hook" style={{left:78,top:282,fontSize:169,fontWeight:800,letterSpacing:-4,lineHeight:1}}>AFTER</Text>
  <Text name="SSC headline" style={{left:76,top:448,fontSize:240,fontWeight:800,letterSpacing:-7,lineHeight:1,color:'#E82332'}}>SSC?</Text>
  <Text name="Next move question" style={{left:88,top:731,fontSize:59,fontWeight:600,letterSpacing:-2.3,lineHeight:1.14}}>What’s your<br/>next move?</Text>
  <Journey d="M820 431C913 315 1032 430 928 521C892 554 870 559 870 607M869 645L869 648M787 767C1048 819 1006 1073 899 1210C796 1340 691 1341 705 1478C721 1611 435 1656 213 1558"/>
  <Interactive.Div name="SSC certificate artwork" style={{position:'absolute',left:158,top:948,width:687,height:489,rotate:'-10deg'}}><Certificate/></Interactive.Div>
  <Interactive.Div name="Camera career object" style={{position:'absolute',left:30,top:1271,width:315,height:244,rotate:'-12deg'}}><Camera/></Interactive.Div>
  <Interactive.Div name="Commerce career object" style={{position:'absolute',left:742,top:906,width:252,height:195,rotate:'10deg'}}><ShoppingStore/></Interactive.Div>
  <Interactive.Div name="Data career object" style={{position:'absolute',left:681,top:1423,width:282,height:218,rotate:'7deg'}}><DataVisualization/></Interactive.Div>
  <svg width="300" height="120" viewBox="0 0 300 120" style={{position:'absolute',left:145,top:1534,rotate:'-17deg'}}>
    <path d="M20 94L280 20V94Z" fill={c.gold} stroke={c.navy} strokeWidth="2.5"/><path d="M93 79L248 36V79Z" fill={c.ivory} stroke={c.navy} strokeWidth="2"/>
    {Array.from({length:16},(_,i)=><path key={i} d={`M${36+i*15} 94v-${i%5===0?15:8}`} stroke={c.navy} strokeWidth="2"/>)}
  </svg>
  <Label y={1659} color={c.red}>EDUCATION → SKILLS → POSSIBILITY</Label>
  <Footer index="01"/>
</Frame>;

export const ChinaStyleFrame = () => <Frame grid>
  <Label y={177}>A NEW DIRECTION / A NEW FUTURE</Label>
  <Text name="Study diploma heading" style={{left:88,top:289,fontSize:60,fontWeight:700,letterSpacing:-.7}}>STUDY DIPLOMA IN</Text>
  <Text name="In China destination" style={{left:77,top:386,fontSize:216,fontWeight:800,letterSpacing:-6,lineHeight:1,color:'#E82332'}}>CHINA</Text>
  <Text name="Destination preposition" style={{left:84,top:620,fontSize:32,fontWeight:700,letterSpacing:6}}>YOUR INTERNATIONAL CHAPTER</Text>
  <Interactive.Div name="Bangladesh to Quanzhou map" style={{position:'absolute',left:14,top:682,width:755,height:453}}><TravelMap/></Interactive.Div>
  <Journey d="M730 861C925 813 1003 961 939 1077C886 1173 639 1174 576 1277C526 1364 561 1448 351 1472" width={4}/>
  <Interactive.Div name="Supplied college photo postcard" style={{position:'absolute',left:314,top:1059,width:650,height:445,rotate:'-5deg',backgroundColor:'#FFFFFF',padding:17,boxSizing:'border-box',boxShadow:'4px 22px 35px #081D3A18'}}>
    <CanvasImage name="Quanzhou supplied campus photo" src={staticFile(campaign.campus)} style={{width:'100%',height:356,objectFit:'cover'}}/>
    <div style={{fontFamily:fonts.body,fontSize:20,letterSpacing:2,marginTop:16,color:c.inkSoft}}>QUANZHOU, FUJIAN / YOUR NEXT CAMPUS</div>
  </Interactive.Div>
  <div style={{position:'absolute',left:95,top:1212,width:270,height:185,border:'3px solid #E82332',rotate:'-10deg',backgroundColor:c.ivory,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',color:c.red}}>
    <div style={{fontSize:20,letterSpacing:5,fontFamily:fonts.body,fontWeight:600}}>NEXT INTAKE</div><div style={{fontSize:46,fontWeight:800,letterSpacing:-1,marginTop:7}}>{campaign.intake.split(' ')[0]}</div><div style={{fontSize:51,fontWeight:800,lineHeight:1}}>{campaign.intake.split(' ')[1]}</div>
    <div style={{position:'absolute',inset:9,border:'1px solid #E82332'}}/>
  </div>
  <Text name="College name" style={{left:88,top:1544,fontSize:43,fontWeight:700,letterSpacing:-.7,lineHeight:1.22,width:900,whiteSpace:'pre-line'}}>{campaign.college.replace(' Vocational', '\nVocational')}</Text>
  <Label y={1669} color={c.red}>{campaign.location.toUpperCase()}</Label>
  <Footer index="03"/>
</Frame>;

export const ScholarshipStyleFrame = () => <Frame dark>
  <Label y={177} color="#B4BECA">THE SCHOLARSHIP ADVANTAGE</Label>
  <Text name="Scholarship scene heading" style={{left:84,top:300,fontSize:91,fontWeight:800,letterSpacing:-2,lineHeight:1.12}}>BIG AMBITION.<br/>LESS TUITION.</Text>
  <Label y={624} color="#AAB7C6">ORIGINAL ANNUAL TUITION</Label>
  <Text name="Original tuition" style={{left:88,top:676,fontSize:99,fontWeight:600,letterSpacing:-2,color:'#AAB7C6'}}>{campaign.originalTuition.toLocaleString('en-US')} <span style={{fontSize:34,letterSpacing:0}}>RMB</span></Text>
  <Journey d="M80 746C226 724 403 734 600 716C728 701 806 694 907 651" width={6}/>
  <Text name="Scholarship deduction" style={{left:642,top:771,fontSize:51,fontWeight:700,color:'#FFB5AA',letterSpacing:-1.5}}>−{campaign.scholarshipDeduction.toLocaleString('en-US')} <span style={{fontSize:23}}>RMB</span></Text>
  <div style={{position:'absolute',left:88,right:88,top:864,height:1,backgroundColor:'#445369'}}/>
  <Text name="Annual tuition after scholarship" style={{left:63,top:900,fontSize:305,fontWeight:800,letterSpacing:-7,lineHeight:1.05,fontVariantNumeric:'tabular-nums'}}>{campaign.annualTuition.toLocaleString('en-US')}</Text>
  <Text name="Tuition currency and period" style={{left:91,top:1240,fontSize:51,fontWeight:600,letterSpacing:2}}>RMB / YEAR</Text>
  <div style={{position:'absolute',right:93,top:1259,rotate:'-6deg',color:'#FAF8F3',fontFamily:fonts.body,fontSize:25,letterSpacing:2.8,border:'2px solid #FAF8F3',padding:'12px 20px'}}>AFTER SCHOLARSHIP</div>
  <div style={{position:'absolute',left:88,top:1405,width:904,height:245,backgroundColor:c.ivory,color:c.navy,padding:'31px 34px',boxSizing:'border-box'}}>
    <div style={{fontSize:66,fontWeight:800,letterSpacing:-1.5,lineHeight:1.1}}>{campaign.scholarshipYears} YEARS.</div>
    <div style={{fontFamily:fonts.body,fontSize:30,fontWeight:600,letterSpacing:1.1,marginTop:19}}>{campaign.scholarshipType}</div>
    <svg width="103" height="103" viewBox="0 0 103 103" style={{position:'absolute',right:30,top:28}}><circle cx="51" cy="51" r="42" fill="none" stroke={c.red} strokeWidth="3"/><path d="M29 52L44 67L76 35" fill="none" stroke={c.red} strokeWidth="5"/></svg>
    <div style={{height:2,backgroundColor:c.red,width:92,marginTop:24}}/>
  </div>
  <Footer index="04" dark/>
</Frame>;

const Major = ({number,title,children,left,top}: {number:string;title:ReactNode;children:ReactNode;left:number;top:number}) => <div style={{position:'absolute',left,top,width:407,height:480}}>
  <div style={{position:'absolute',left:0,top:0,color:c.red,fontSize:25,fontWeight:700,fontFamily:fonts.body,letterSpacing:3}}>{number}</div>
  <div style={{position:'absolute',left:-10,top:10,width:407,height:320}}>{children}</div>
  <div style={{position:'absolute',left:0,top:350,fontSize:42,fontWeight:800,letterSpacing:-1,lineHeight:1.2,whiteSpace:'pre-line'}}>{title}</div>
</div>;

export const MajorsStyleFrame = () => <Frame>
  <Label y={177}>FIND THE SKILL THAT MOVES YOU</Label>
  <Text name="Four majors numeral" style={{left:75,top:280,fontSize:235,fontWeight:800,color:'#E82332',letterSpacing:-15,lineHeight:1}}>4</Text>
  <Text name="Skill based majors heading" style={{left:269,top:318,fontSize:75,fontWeight:800,letterSpacing:-1.5,lineHeight:1.13}}>SKILL-BASED<br/>MAJORS</Text>
  <div style={{position:'absolute',left:88,right:88,top:578,height:2,backgroundColor:c.navy}}/>
  <div style={{position:'absolute',left:540,top:620,width:1,height:1015,backgroundColor:c.rule}}/>
  <div style={{position:'absolute',left:88,right:88,top:1118,height:1,backgroundColor:c.rule}}/>
  <Journey d="M96 1069C238 1097 388 1103 492 1071M563 1093C698 1122 930 1122 980 1168M634 1659C799 1674 941 1660 980 1630" width={3}/>
  <Major number="01" title={campaign.majors[0].toUpperCase()} left={88} top={627}><ShoppingStore/></Major>
  <Major number="02" title={campaign.majors[1].toUpperCase().replace(' TECHNOLOGY','\nTECHNOLOGY')} left={590} top={627}><DataVisualization/></Major>
  <Major number="03" title={campaign.majors[2].toUpperCase().replace(' ART','\nART')} left={88} top={1171}><InteriorRoom/></Major>
  <Major number="04" title={campaign.majors[3].toUpperCase().replace(' &','\n&')} left={590} top={1171}><Camera/></Major>
  <Footer index="07"/>
</Frame>;

const WhatsAppMark = ({size=60,color=c.ivory}: {size?:number;color?:string}) => <svg width={size} height={size} viewBox="0 0 64 64" fill="none"><path d="M54 30A23 23 0 0 1 20 50L8 54L12 42A23 23 0 1 1 54 30Z" stroke={color} strokeWidth="3.5"/><path d="M23 18C19 18 17 24 20 31C23 38 29 43 36 44C42 45 46 40 44 37L37 34L33 37C29 36 26 33 25 29L28 26L25 19Z" fill={color}/></svg>;

const Smartphone = () => <svg width="100%" height="100%" viewBox="0 0 510 690" fill="none">
  <defs><filter id="phone-shadow" x="-25%" y="-20%" width="160%" height="160%"><feDropShadow dx="9" dy="15" stdDeviation="12" floodColor={c.navy} floodOpacity=".13"/></filter><pattern id="message-paper" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M21 0V42M0 21H42" stroke={c.navy} strokeWidth=".5" opacity=".045"/></pattern></defs>
  <g filter="url(#phone-shadow)">
    <rect x="57" y="16" width="396" height="650" rx="53" fill="#B2BABF" stroke={c.navy} strokeWidth="3"/>
    <rect x="48" y="12" width="396" height="650" rx="53" fill={c.navy}/>
    <rect x="60" y="25" width="372" height="623" rx="42" fill={c.ivory}/>
    <rect x="173" y="36" width="144" height="26" rx="13" fill={c.navy}/>
    <text x="85" y="59" fontFamily="Inter" fontSize="13" fill={c.navy}>9:41</text>
    <path d="M380 49H397M380 54H393M380 59H389" stroke={c.navy} strokeWidth="2"/>
    <path d="M61 88H431V170H61Z" fill="#ECEFE7"/>
    <path d="M87 118L76 129L87 140" stroke={c.navy} strokeWidth="3"/>
    <circle cx="118" cy="127" r="21" fill={c.navy}/><path d="M106 124L118 118L130 124L118 130ZM111 128V134L118 138L125 134V128" fill={c.ivory}/>
    <text x="150" y="122" fontFamily="Inter" fontWeight="600" fontSize="18" fill={c.navy}>Study Abroad</text><text x="150" y="144" fontFamily="Inter" fontSize="13" fill={c.inkSoft}>Business account</text>
    <rect x="61" y="171" width="370" height="394" fill="url(#message-paper)"/>
    <path d="M90 212H330V292H107L90 307Z" fill="white" stroke="#E0E4DE"/>
    <text x="108" y="242" fontSize="16" fontFamily="Inter" fill={c.navy}>Your next chapter</text><text x="108" y="266" fontSize="16" fontFamily="Inter" fill={c.navy}>starts with a message.</text>
    <path d="M221 337H397V406L382 395H221Z" fill={c.navy}/>
    <text x="242" y="371" fontSize="24" fontWeight="700" fontFamily="Plus Jakarta Sans" fill={c.ivory}>DIPLOMA</text>
    <path d="M360 385L364 389L372 380M367 385L371 389L379 380" stroke={c.gold} strokeWidth="1.7"/>
    <rect x="78" y="572" width="281" height="50" rx="25" fill="white" stroke="#CBD2CB"/>
    <text x="98" y="603" fill={c.inkSoft} fontSize="16" fontFamily="Inter">Message</text><circle cx="391" cy="597" r="25" fill={c.red}/><path d="M381 585L405 597L381 609L385 597Z" fill={c.ivory}/>
    <path d="M189 634H304" stroke={c.navy} strokeWidth="4" strokeLinecap="round"/>
  </g>
</svg>;

export const WhatsAppStyleFrame = () => <Frame>
  <div style={{position:'absolute',left:74,top:155}}><BrandLogo width={355}/></div>
  <div style={{position:'absolute',left:534,top:222,fontFamily:fonts.body,fontSize:25,lineHeight:1.5,color:c.inkSoft}}>{campaign.motto[0]}<br/>{campaign.motto[1]}</div>
  <div style={{position:'absolute',left:88,right:88,top:408,height:1,backgroundColor:c.rule}}/>
  <Text name="Free profile assessment CTA" style={{left:83,top:472,fontSize:97,fontWeight:800,letterSpacing:-2,lineHeight:1.12}}>FREE PROFILE<br/><span style={{color:c.red,fontSize:98}}>ASSESSMENT</span></Text>
  <Text name="Message instruction" style={{left:89,top:748,fontSize:38,fontWeight:500,letterSpacing:-.6}}>One message. Your next chapter.</Text>
  <Journey d="M91 858C185 823 281 883 260 976C235 1090 199 1185 324 1245C491 1323 728 1196 845 1341" width={4}/>
  <div style={{position:'absolute',left:446,top:822,width:510,height:690,rotate:'7deg'}}><Smartphone/></div>
  <div style={{position:'absolute',left:91,top:1014,width:440,height:133,backgroundColor:c.navy,color:c.ivory,padding:'33px 36px',boxSizing:'border-box',rotate:'-5deg',boxShadow:'0 17px 27px #081D3A15'}}>
    <div style={{fontFamily:fonts.body,fontSize:18,letterSpacing:3,color:'#AAC1CC',marginBottom:8}}>SEND THE WORD</div><div style={{fontSize:47,fontWeight:800,letterSpacing:2}}>DIPLOMA <span style={{fontWeight:400,color:'#E6AC3D'}}>↗</span></div>
    <svg width="24" height="24" style={{position:'absolute',left:20,bottom:-22}}><path d="M0 0H24L0 24Z" fill={c.navy}/></svg>
  </div>
  <div style={{position:'absolute',left:0,right:0,top:1405,bottom:0,backgroundColor:c.navy}}/>
  <div style={{position:'absolute',left:88,top:1450,display:'flex',gap:17,alignItems:'center'}}><WhatsAppMark size={51}/><div style={{fontSize:39,fontWeight:600,color:c.ivory,letterSpacing:-.5}}>WhatsApp Now</div><svg width="52" height="40" viewBox="0 0 52 40" style={{marginLeft:290}}><path d="M2 20H47M30 3L47 20L30 37" stroke={c.ivory} strokeWidth="3" fill="none"/></svg></div>
  <Text name="WhatsApp contact number" style={{left:84,top:1539,fontSize:78,fontWeight:700,letterSpacing:-1.5,color:'#FAF8F3',whiteSpace:'nowrap'}}>{campaign.whatsappDisplay}</Text>
  <div style={{position:'absolute',left:88,top:1678,fontFamily:fonts.body,fontSize:23,color:'#C3CCD4',letterSpacing:1.3}}>{campaign.intake} INTAKE <span style={{color:'#E82332',margin:'0 17px'}}>•</span> LIMITED SEATS</div>
  <div style={{position:'absolute',left:88,right:88,top:1757,height:1,backgroundColor:'#3F5268'}}/>
  <Label y={1791} color="#A0ADBB">YOUR NEXT LINE STARTS HERE.</Label>
</Frame>;
