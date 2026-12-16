'use client';

import { useEffect, useRef, useState } from 'react';
import './edition.css';

const scenes = [
  ['School','Where it','begins','On the school steps in North Lebanon, she wonders what she’ll be when she grows up.','Explore schools','/schools','72%'],
  ['Classroom','One more','question','Her teacher asks for an essay. She interviews a classmate and writes her first story.','Explore learning','/learning','70%'],
  ['University','A wider','world','On campus, she finds friends who want to start a student newspaper.','Find a university','/universities','75%'],
  ['Graduation','Caps in','the air','Four years of reporting, late nights and rewrites. Now it’s time to put her best work together.','Build a portfolio','/portfolio-builder','73%'],
  ['First job','Her first','byline','The newsroom calls. Her first assignment takes her back to the school where it all began.','Explore jobs','/jobs','67%'],
  ['Tripoli','Your story','is next','Shabab News has shared the voices of young people in Lebanon since 2001. What should we cover next?','Share your story','#contact-preview','64%']
];

export default function Journey(){
  const root = useRef<HTMLElement>(null);
  const [active,setActive] = useState(0);
  useEffect(()=>{
    const host = root.current!;
    const stage = host.querySelector<HTMLElement>('.journeyStage')!;
    const layers = Array.from(host.querySelectorAll<HTMLElement>('.journeyScene'));
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    function draw(){
      frame = 0;
      const rect = host.getBoundingClientRect();
      if(reduce.matches || rect.bottom<0 || rect.top>innerHeight) return;
      const range = Math.max(1,rect.height-stage.offsetHeight);
      const progress = Math.min(1,Math.max(0,-rect.top/range))*5;
      setActive(Math.round(progress));
      layers.forEach((layer,i)=>{
        const d = progress-i;
        const t = Math.min(1,Math.max(0,(d+.73)/.46));
        layer.style.opacity = String(d>1?0:t*t*(3-2*t));
        if(d < -.76 || d>1) return;
        layer.style.setProperty('--distance',String(d));
      });
    }
    function schedule(){if(!frame) frame=requestAnimationFrame(draw);}
    function move(e:PointerEvent){
      if(e.pointerType==='mouse' && !reduce.matches)
        stage.style.setProperty('--drift', (e.clientX/innerWidth-.5)*18+'px');
    }
    draw();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    reduce.addEventListener('change',schedule);
    stage.addEventListener('pointermove',move);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      reduce.removeEventListener('change',schedule);
      stage.removeEventListener('pointermove',move);
    };
  },[]);
  function jump(i:number){
    const el=root.current!;
    const top=scrollY+el.getBoundingClientRect().top+(el.offsetHeight-el.firstElementChild!.clientHeight)*i/5;
    window.scrollTo({top,behavior:'smooth'});
  }
  return (
    <section className="snEdition" ref={root} aria-label="A student journey across North Lebanon">
      <div className="journeyStage">
        {scenes.map(([label,line,end,story,action,url,focus],i)=>{
          const Heading=i===0?'h1':'h2';
          return <article key={label} className="journeyScene">
            <div className="journeyPhoto" style={{backgroundImage:'url(/j'+i+'.webp)',backgroundPosition:focus+' center'}}/>
            <div className="journeyCopy" hidden={active!==i}>
              <small>0{i+1}　/　{label}</small>
              <Heading>{line} <br/>{end}<span>.</span></Heading>
              <p>{story}</p>
              <a href={url}>{action}　↗</a>
            </div>
          </article>;
        })}
        <div className="journeyBar">
          <div>{scenes.map(([label],i)=><button key={label} onClick={()=>jump(i)} aria-label={label} aria-pressed={active===i}>0{i+1}</button>)}</div>
          <a href="#latest-news">Latest news ↓</a>
        </div>
      </div>
    </section>
  );
}
