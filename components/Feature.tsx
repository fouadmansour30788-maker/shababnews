'use client';

import {useRef,useState} from 'react';
import Link from 'next/link';
import {motion,useScroll,useTransform,useMotionValueEvent,useReducedMotion} from 'framer-motion';
import './feature.css';
import {Scene} from './Folio';

const chapters={
  about:['01','About us','It began in','Tripoli','In 2001, Firas Mawlawi started a free magazine for young people in North Lebanon. Meet the people behind its pages.','Our story','/newsprint.webp'],
  news:['02','News archive','Campus','headlines','Browse school and university stories from May 2025 in Arabic, French and English.','Browse stories','/news/n1.jpg'],
  schools:['03','School directory','Find your','school','Search North Lebanon by school name or location. Compare languages, programmes and admissions.','Explore schools','/j0.webp'],
  universities:['04','University guide','Your future','starts here','Search by city or major, then open a university profile for faculties, admissions and directions.','Explore universities','/j2.webp'],
  events:['05','Events archive','Be part of','the moment','From student performances to university open days, revisit the summer of 2026 in North Lebanon.','Browse calendar','/news/n8.jpg'],
  magazine:['06','Magazine archive','Back in','print','Explore the 2019 collection. Preview each issue’s theme and request a copy from the editorial team.','Browse issues','/j3.webp'],
  contact:['07','Contact','Let’s','connect','Send a campus tip, propose an interview or find our office in Tripoli.','Contact the team','/j5.webp'],
} as const;

const isWide=(p:string)=>['schools','universities','news'].includes(p);
export default function Feature({page,detail}:{page:keyof typeof chapters;detail?:string}){
  const [number,label,line,end,body,cta,image]=chapters[page];
  const root=useRef<HTMLElement>(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:root,offset:['start start','end 80%']});
  const rise=useTransform(scrollYProgress,[0,1],[0,-18]);
  const tilt=useTransform(scrollYProgress,[0,1],[-2,3]);
  const grow=useTransform(scrollYProgress,[0,1],[1,isWide(page)?1.25:1.09]);
  useMotionValueEvent(scrollYProgress,'change',v=>{
    if(!reduced) root.current?.style.setProperty('--travel',String(v));
  });
  const [paused,setPaused]=useState(true);
  const isGuide=page==='schools'||page==='universities';
  const video=page==='schools'?'/schools-hero.mp4':'/uni-hero.mp4';
  const clip=useRef<HTMLVideoElement>(null);
  return <header className={'issueHero issue-'+page} ref={root}
    onPointerMove={e=>{
      if(reduced||e.pointerType!=='mouse')return;
      const b=e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--lean',((e.clientX-b.left)/b.width-.5)*12+'deg');
      e.currentTarget.style.setProperty('--shift',((e.clientY-b.top)/b.height-.5)*-22+'px');
    }}>
    <div className="issueStage"><div className="issueInner">
      <div className="issueIntro">
        <small>{number}　/　{label}</small>
        <h1>{line}<br/>{end}<span>.</span></h1>
        <p>{body}</p>
        <a href="#browse">{cta}　↓</a>
        {page==='contact'&&<a href="#office">Find us ↗</a>}
      </div>
      <motion.div className="issueScene" style={reduced?{}:{y:rise,rotateZ:tilt,scale:grow}}>
        <div className="issueArt">
          {['news','about'].includes(page)&&['/j0.webp','/j2.webp'].map((src,i)=><div key={src} aria-hidden className={'depthPhoto photo'+i} style={{backgroundImage:'url('+src+')'}}/> )}
          {page==='contact'&&<div className="paperFlight" aria-hidden><i/><i/><i/></div>}
          {page==='universities'&&<div className="capFlight" aria-hidden><i/><b/><span/></div>}
          
          {page==='magazine'&&<><div className="issueBack left"/><div className="issueBack right"/></>}
          <div className="issueMain" style={{backgroundImage:'url('+image+')'}}>
            {(isGuide||page==='news')&&<Scene n={page==='schools'?0:page==='universities'?1:2}/>}
            {page==='events'&&<div className="ticketFace">Student<br/>events</div>}
            {isGuide&&<video ref={clip} poster={image} src={video} muted playsInline loop preload="metadata" className={paused?"":"playing"} onPause={()=>setPaused(true)} onPlay={()=>setPaused(false)}/>}
            {page==='schools'&&<div className="gatePair" aria-hidden><i/><i/></div>}
            {page==='about'&&<div className="issuePortrait"/>}
            {page==='news'&&<div className="issueByline">SHABAB NEWS　 /　 2025</div>}
            {page==='events'&&<div className="issueTicket"><b>SUMMER ‘26</b><span>NORTH LEBANON　 /　 ARCHIVE</span><i/></div>}
            {page==='magazine'&&<div className="issueCover" style={{backgroundImage:"linear-gradient(90deg,#001c3055,transparent),url(/j3.webp)"}}>SHABAB<br/>NEWS<small>DECEMBER　2019</small></div>}
            {page==='contact'&&<div className="issuePost">Tripoli, Lebanon <span>✉</span></div>}
          </div>
        </div>
      </motion.div>
      {isGuide&&<button type="button" className="guidePlayback" onClick={()=>{
        const v=clip.current;
        if(v){if(v.paused)void v.play().catch(()=>setPaused(true));else v.pause()}
      }}>{paused?'▶ Play':'Ⅱ Pause'}</button>}
    </div>
    <div className="issueLine"><Link href="/">Shabab News</Link><span>{detail||'North Lebanon　 /　 Est. 2001'}</span></div>
  </div></header>;
}
