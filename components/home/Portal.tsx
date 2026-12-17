'use client';

import {useEffect, useRef} from 'react';
import './portal.css';

export default function Portal(){
  const ref=useRef<HTMLElement>(null);
  useEffect(()=>{
    const host=ref.current!;
    const stage=host.querySelector<HTMLElement>('.futureStage')!;
    const copy=host.querySelector<HTMLElement>('.futureCopy')!;
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0;
    const ease=(value:number)=>{
      const t=Math.max(0,Math.min(1,value));
      return t*t*(3-2*t);
    };
    function draw(){
      frame=0;
      const rect=host.getBoundingClientRect();
      const p=motion.matches?0:Math.max(0,Math.min(1,-rect.top/Math.max(1,rect.height-stage.clientHeight)));
      const enter=ease(p);
      stage.style.setProperty('--through',String(enter));
      stage.style.opacity=String(1-ease((p-.78)/.22));
      stage.style.pointerEvents=p>.8?'none':'auto';
      copy.style.opacity=String(1-ease(p/.43));
      copy.inert=p>.42;
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
    function move(e:PointerEvent){
      if(!motion.matches && e.pointerType==='mouse')
        stage.style.setProperty('--lean',((e.clientX/innerWidth-.5)*6)+'deg');
    }
    draw();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    stage.addEventListener('pointermove',move);
    motion.addEventListener('change',schedule);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      stage.removeEventListener('pointermove',move);
      motion.removeEventListener('change',schedule);
    };
  },[]);
  function explore(){
    const journey=ref.current?.nextElementSibling;
    journey?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  return <section ref={ref} aria-label="Window to the future" className="futureHero">
    <div className="futureStage">
      <div className="futureCoast" aria-hidden="true"/>
      <div className="futureFrame" aria-hidden="true"><div/></div>
      <div className="futureCopy">
        <h1>Step into<br/>your future.</h1>
        <button onClick={explore}>Explore <span aria-hidden="true">↓</span></button>
      </div>
    </div>
  </section>;
}
