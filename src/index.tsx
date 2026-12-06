import React from 'react';
import {AbsoluteFill,Audio,Composition,OffthreadVideo,Sequence,interpolate,Easing,useCurrentFrame,staticFile,registerRoot} from 'remotion';
const cues:[number,number,string,string,string[]][] = [
[.352,1.528,'Welcome to the masterclass.','MASTERCLASS',[]],
[1.558,5.613,'This masterclass is all about how to build a successful coaching practice, and I’m','COACHING PRACTICE',['↗','◎','▤']],
[5.613,7.069,'Really excited to be sharing it with you.','',['✦']],
[7.294,10.237,'My name is Eric Edmeades, I’ll be your host, and here’s why I’m excited.','ERIC EDMEADES',['◎']],
[10.681,13.210,'Because if you’re here right now, it means that you’re curious or','',['?','◎']],
[13.212,16.929,'Intrigued about either growing your existing coaching practice or starting','',['↗','＋']],
[16.930,18.305,'One, and that tells me something.','',['✦']],
[18.352,21.793,'It tells me that you and I have something in common, and that is that you like to','',['◎','◎']],
[21.793,25.113,'Help people, that you wanna help people have better results, better performance,','',['↗','▥','✓']],
[25.125,27.940,'Maybe in their business, maybe in their health and fitness, maybe in their','',['▥','♡']],
[27.940,29.482,'Relationship or in their parenting style.','',['♡','⌂']],
[29.799,33.370,'Ultimately, what you wanna do is help people have a better quality of life.','',['✦','♡']]];
const ease=Easing.bezier(.16,1,.3,1); const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const mix=(f:number,a:number,b:number,x:number,y:number)=>interpolate(f,[a,b],[x,y],{...clamp,easing:ease});
const glass:React.CSSProperties={background:'rgba(255,255,255,.17)',backdropFilter:'blur(28px)',border:'1.5px solid rgba(255,255,255,.45)',borderRadius:36,boxShadow:'0 20px 70px #0004',color:'white'};
const Masterclass=({matte=false}:{matte:boolean})=>{const f=useCurrentFrame();const t=f/30;const i=cues.findIndex(c=>t>=c[0]&&t<c[1]);const c=cues[i];const local=c?f-Math.round(c[0]*30):0;const len=c?Math.round((c[1]-c[0])*30):0;const enter=mix(local,0,10,0,1);const exit=mix(local,len-6,len,1,0);const a=enter*exit;const zoom=1+0.045*Math.sin(f/80);const shift=i%3===1?-35:i%3===2?35:0;const px=shift*enter;const videoStyle:React.CSSProperties={position:'absolute',width:2260,height:1271,left:(1080-2260)/2+px,top:370,objectFit:'contain',transform:`scale(${zoom})`,transformOrigin:'50% 40%'};
// Only use matte=true after placing the transparent Runway WEBM in public/matte.webm.
const hero=i===0?'MASTERCLASS':i===1&&local>65?'SUCCESSFUL\nCOACHING PRACTICE':i===3&&local>23?'ERIC EDMEADES':'';
const tail=i===0?'Welcome to the':i===1&&hero?'and I’m':i===3&&hero?'I’ll be your host, and here’s why I’m excited.':c?.[2];
// Phrase-level SRT; intra-phrase hero timing is approximate. Keep all remaining words in captions.
const caption=i===0?'Welcome to the':i===1&&hero?'and I’m':i===3&&hero?'I’ll be your host, and here’s why I’m excited.':c?.[2];
return <AbsoluteFill style={{background:'radial-gradient(ellipse at 65% 25%, #55565b 0%,#222327 42%,#111114 85%)',fontFamily:'Inter, Arial, sans-serif',overflow:'hidden',color:'white'}}>
<OffthreadVideo src={staticFile('presenter.mp4')} style={{...videoStyle,opacity:matte?0:1,maskImage:'linear-gradient(transparent 0%,black 7%,black 87%,transparent 100%)'}}/>
{matte&&<Audio src={staticFile('presenter.mp4')}/>}
<div style={{position:'absolute',left:84,top:145,fontSize:24,fontWeight:600,letterSpacing:5,color:'#ff3b30'}}>MASTERCLASS / 01</div>
<div style={{position:'absolute',top:210,left:80,right:80,height:2,background:'#ffffff30'}}><div style={{height:2,width:`${f/1006*100}%`,background:'#ff3b30'}}/></div>
{hero&&<div style={{position:'absolute',left:75,right:75,top:255,opacity:a,transform:`translateY(${(1-enter)*55}px)`,fontSize:i===1?78:102,fontWeight:800,lineHeight:1.03,whiteSpace:'pre-line',letterSpacing:-4,color:i===0?'#ff3b30':'white'}}>{hero}</div>}
{c?.[4].map((s,j)=>{const q=mix(local,j*5,j*5+13,0,1);const left=j%2===0;return <div key={j} style={{...glass,position:'absolute',left:left?85:780,top:560+j*200,width:215,height:175,display:'grid',placeItems:'center',fontSize:85,fontWeight:500,opacity:q*exit,transform:`translate(${(left?-1:1)*(1-q)*120}px,${(1-q)*70}px) scale(${.8+.2*q})`,color:'#ff3b30'}}>{s}</div>})}
{matte&&<OffthreadVideo muted src={staticFile('matte.webm')} style={videoStyle}/>}
{[5,7,8,9,10,11].includes(i)&&<div style={{...glass,position:'absolute',left:i%2?80:590,top:1240,width:400,height:120,opacity:a,transform:`translateY(${(1-enter)*75}px)`,display:'flex',alignItems:'center',justifyContent:'center',gap:14}}>{[0,1,2,3,4].map(j=><div key={j} style={{width:46,height:mix(local,j*3,j*3+20,8,35+j*9),borderRadius:12,background:j===4?'#ff3b30':'#ffffffaa'}}/>)}</div>}
{caption&&<div style={{position:'absolute',bottom:390,left:80,right:80,textAlign:'center',fontWeight:650,fontSize:49,lineHeight:1.22,textShadow:'0 3px 15px #000',opacity:Math.min(1,local/3+.1),padding:'20px 12px',background:'linear-gradient(90deg,transparent,#111b,transparent)'}}>{caption}</div>}
{cues.map((v,j)=><Sequence key={j} from={Math.round(v[0]*30)} durationInFrames={10}><Audio src={staticFile(j%3===0?'impact.wav':'tick.wav')} volume={.23}/></Sequence>)}
</AbsoluteFill>};
const Root=()=> <><Composition id="Masterclass" component={Masterclass} durationInFrames={1006} fps={30} width={1080} height={1920} defaultProps={{matte:false}}/></>;registerRoot(Root);
