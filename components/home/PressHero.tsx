'use client';

import {useEffect,useRef} from 'react';
import './press.css';

function Paper(){
  return <div className="pressPaper">
    <div className="pressMast">Shabab News</div>
    <div className="pressRule">NORTH LEBANON <span>YOUTH EDITION</span> EST. 2001</div>
    <strong>A generation finds its voice</strong>
    <div className="pressPicture"/>
    <div className="pressColumns">
      <div><b>Inside the classroom</b>Every student has a story. In schools across North Lebanon, young writers are discovering how to tell theirs. For some, it starts with a question and a blank page.</div>
      <div><b>Campus life</b>From the first day of university to the last exam, friendships and shared projects shape the years students remember. Meet the people behind the stories.</div>
      <div><b>Beyond graduation</b>What comes after the cap and gown? We follow one student from her first school assignment to a desk in the newsroom and her first published story.</div>
    </div>
  </div>;
}

export default function PressHero(){
  const ref=useRef<HTMLElement>(null);
  useEffect(()=>{
    const host=ref.current!;
    const stage=host.querySelector<HTMLElement>('.pressStage')!;
    const texts=Array.from(host.querySelectorAll<HTMLElement>('.pressText'));
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0;
    function ease(x:number){
      const t=Math.max(0,Math.min(1,x));
      return t*t*(3-2*t);
    }
    function draw(){
      frame=0;
      const rect=host.getBoundingClientRect();
      const p=motion.matches?0:Math.max(0,Math.min(1,-rect.top/Math.max(1,rect.height-stage.clientHeight)));
      const left=ease((p-.035)/.275),right=ease((p-.125)/.265);
      const flip=ease((p-.36)/.255),zoom=ease((p-.79)/.21);
      const turn=Math.sin(Math.PI*flip);
      const style=stage.style;
      style.setProperty('--l',left+'');
      style.setProperty('--r',right+'');
      style.setProperty('--flip',flip+'');
      style.setProperty('--yaw',(-15+left*15-180*flip+10*flip*(1-zoom))+'deg');
      style.setProperty('--roll',(7-13*left+3*flip+3*zoom)+'deg');
      style.setProperty('--zoom',zoom+'');
      style.setProperty('--focus',Math.max(turn,zoom)+'');
      style.setProperty('--size',1+.09*turn+.09*flip+.36*zoom+'');
      style.setProperty('--screen',ease((p-.825)/.11)+'');
      stage.style.opacity=String(1-ease((p-.93)/.07));
      stage.style.pointerEvents=p>=.93?'none':'auto';
      texts.forEach((el,i)=>{
        const alpha=i?ease((p-.50)/.11)*(1-ease((p-.765)/.09)):1-ease((p-.25)/.14);
        el.style.opacity=String(alpha);
        el.style.transform='translateY('+((1-alpha)*(i?32:-42))+'px)';
        el.inert=alpha<.2 && !motion.matches;
      });
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
    function move(e:PointerEvent){
      if(motion.matches||e.pointerType!=='mouse')return;
      stage.style.setProperty('--mx',String(e.clientX/innerWidth-.5));
      stage.style.setProperty('--my',String(e.clientY/innerHeight-.5));
    }
    draw();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    motion.addEventListener('change',schedule);
    stage.addEventListener('pointermove',move);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      motion.removeEventListener('change',schedule);
      stage.removeEventListener('pointermove',move);
    };
  },[]);
  function advance(fraction:number){
    const el=ref.current!;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced){el.nextElementSibling?.scrollIntoView({behavior:'instant'});return;}
    window.scrollTo({top:scrollY+el.getBoundingClientRect().top+(el.offsetHeight-el.firstElementChild!.clientHeight)*fraction,behavior:'smooth'});
  }
  return <section className="pressHero" ref={ref} aria-label="From print to mobile">
    <div className="pressStage">
      <div className="pressLight"/>
      <div className="pressText">
        <small>SHABAB NEWS　 /　 SINCE 2001</small>
        <h1>It started<br/>on paper<span>.</span></h1>
        <p>Stories from Lebanon’s schools and campuses, told by the generation living them.</p>
        <button onClick={()=>advance(.68)}>From print to mobile　↓</button>
      </div>
      <div className="pressText pressNow">
        <small>SHABAB NEWS　 /　 TODAY</small>
        <h2>Now in<br/>your hands<span>.</span></h2>
        <p>Follow campus news, discover events and find your next opportunity.</p>
        <a href="https://apps.apple.com/us/app/shabab-news/id6775060687">App Store ↗</a> <a href="https://play.google.com/store/apps/details?id=com.firasmawlawi.shababnews">Google Play ↗</a>
      </div>
      <div className="pressObject" aria-hidden="true">
        <div className="pressShadow"/>
        <div className="pressTilt">
          <div className="pressSpin">
            <div className="pressSheet">
              {['Left','Middle','Right'].map(part=><div key={part} className={'pressPanel press'+part}><Paper/></div>)}
            </div>
            <div className="pressRim"/>
            <div className="pressPhone">
              <div className="pressDisplay">
                <div className="pressIsland"/>
                <b>Shabab News</b>
                <div className="pressFeed"/>
                <small>STUDENT JOURNEY　 /　 01</small>
                <strong>Where it begins.</strong>
                <div className="pressThumb">Beyond school</div>
                <div className="pressThumb">Life on campus</div>
                <div className="pressHome"/>
              </div>
            </div>
          </div>
        </div>
      </div>
      <button className="pressSkip" onClick={()=>advance(1)}>Student Journey　↓</button>
      <div className="pressExit" aria-hidden="true"/>
    </div>
  </section>;
}
