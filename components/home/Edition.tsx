'use client';

import { useEffect, useRef } from 'react';
import './edition.css';

function animateEdition(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const stage = root.querySelector<HTMLElement>('.snStage')!;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const links = Array.from(root.querySelectorAll<HTMLElement>('.snChapter'));
  const buttons = Array.from(root.querySelectorAll('button'));
  const photos = ['/cover.webp','/grad.webp'].map(src => {
    const image = new Image();
    image.src = src;
    return image;
  });
  let frame = 0, x = 0, y = 0, current = -1;
  const clamp = (v:number) => Math.min(1,Math.max(0,v));
  const ease = (v:number) => clamp(v)**2*(3-2*clamp(v));
  const pages = photos.map((image,i) => {
    const page = document.createElement('canvas');
    page.width = 840;
    page.height = 1260;
    const c = page.getContext('2d')!;
    function paint(){
      c.fillStyle = '#06596a';
      c.fillRect(0,0,840,1260);
      if(image.naturalWidth) c.drawImage(image,0,0,840,1260);
      c.fillStyle = 'white';
      c.font = '900 166px Arial,sans-serif';
      c.fillText(i?'CLASS':'SHABAB',45,173,750);
      c.fillText(i?'OF 2026':'NEWS',45,311,740);
      c.font = 'bold 22px Arial';
      c.fillText(i?'C A M P U S   /   L E B A N O N':'L E B A N O N    •    S I N C E    2 0 0 1',52,365);
      c.fillRect(48,1136,170,73);
      c.fillStyle = '#111';
      for(let j=0;j<150;j+=5) c.fillRect(58+j,1144,1+j%4,56);
      const gloss = c.createLinearGradient(0,0,840,0);
      ['#0017','#fff4','#0002','#fff0','#fff2','#0000'].forEach((color,k)=>gloss.addColorStop([0,.018,.035,.09,.65,1][k],color));
      c.fillStyle = gloss;
      c.fillRect(0,0,840,1260);
    }
    paint();
    image.onload = () => { paint(); schedule(); };
    return page;
  });

  function render(){
    frame = 0;
    const rect = root.getBoundingClientRect();
    if(rect.bottom<0 || rect.top>innerHeight) return;
    const p = media.matches ? 0 : 3*clamp(-rect.top/Math.max(1,rect.height-stage.offsetHeight));
    const chapter = media.matches ? -1 : Math.round(p);
    if(current!==chapter || media.matches){
      current = chapter;
      links.forEach((el,i)=>{el.hidden = i!==chapter && !media.matches;});
      buttons.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===chapter)));
    }
    if(media.matches) return;
    const turn = ease((p-.12)/.76);
    const dissolve = ease((p-1.22)/.62);
    const digital = ease((p-2.12)/.76);
    stage.style.setProperty('--cool',String(ease(p/2)));
    canvas.style.transform = 'perspective(1200px) rotateY('+(-14+turn*18+x*9-digital*12)+'deg) rotateX('+(5-y*8)+'deg) rotateZ('+(8-turn*13+digital*9)+'deg) scale('+(1+.09*Math.sin(p*Math.PI))+')';
    stage.style.backgroundPosition = (50+x*10)+'% '+(50+y*10+p*4)+'%';
    const c = ctx;
    c.setTransform(1,0,0,1,0,0);
    c.clearRect(0,0,1800,1600);
    c.translate(480,170);
    c.save();
    c.globalAlpha = 1-dissolve;
    c.translate(0,-180*dissolve);
    for(let j=18;j>0;j--){
      c.fillStyle = j%3?'#f7f3e8':'#b7ae9f';
      c.fillRect(-j,j,840,1260);
    }
    c.drawImage(pages[1],0,0);
    // Project narrow strips around a moving curved fold, reversing the back face.
    if(turn===0) c.drawImage(pages[0],0,0);
    else if(turn<1){
      c.globalAlpha=clamp((1-turn)*7);
      const fold = 840*(1-turn);
      const radius = 100*Math.sin(Math.PI*turn);
      c.drawImage(pages[0],0,0,fold,1260,0,0,fold,1260);
      const shade = c.createLinearGradient(fold,0,fold+radius*2,0);
      shade.addColorStop(0,'#12100e99');
      shade.addColorStop(1,'#12100e00');
      c.fillStyle = shade;
      c.fillRect(fold,0,radius*2,1260);
      for(let u=0;u<840-fold;u+=2){
        const angle = Math.min(Math.PI,u/radius);
        const dx = fold+radius*Math.sin(angle)-Math.max(0,u-Math.PI*radius);
        const lift = (1-Math.cos(angle))*radius*.5+u*.045;
        if(angle<Math.PI/2) c.drawImage(pages[0],fold+u,0,2,1260,dx,-lift,3,1260+2*lift);
        else {
          const brightness = 92+6*Math.sin(angle)-turn*11;
          c.fillStyle = 'hsl(40 28% '+brightness+'%)';
          c.fillRect(dx,-lift,3,1260+2*lift);
        }
      }
    }
    c.restore();
    const logo = dissolve*(1-digital);
    if(logo>0){
      c.save();
      c.globalAlpha = logo;
      c.font = '900 1310px Arial';
      c.textAlign = 'center';
      const glass = c.createLinearGradient(0,150,670,1060);
      ['#004652','#74f5e8','#087e85','#ecffff','#04b2b6','#003f50'].forEach((v,i)=>glass.addColorStop(i/5,v));
      for(let k=32;k>=0;k-=2){
        c.fillStyle = k?'#046570':glass;
        c.fillText('S',420-k,1090+k);
      }
      c.restore();
    }
    if(digital>0){
      c.save();
      c.globalAlpha = digital;
      c.beginPath();
      c.roundRect(80,0,680,1260,100);
      c.fillStyle = '#11252c';
      c.fill();
      c.beginPath();
      c.roundRect(100,20,640,1220,82);
      c.clip();
      c.fillStyle = 'white';
      c.fillRect(100,20,640,1220);
      c.drawImage(pages[0],100,20,640,960);
      c.fillStyle = '#11252c';
      c.beginPath(); c.roundRect(322,36,196,40,20); c.fill();
      c.font = 'bold 54px Arial';
      c.fillText('Campus stories',146,1070);
      c.fillStyle = '#007578';
      c.font = 'bold 32px Arial';
      c.fillText('NEWS      EVENTS      TOOLS',146,1160);
      c.restore();
    }
    const scatter = Math.sin(Math.PI*(dissolve+digital))**2;
    if(scatter>.001){
      c.globalAlpha = scatter;
      c.fillStyle = '#00848b';
      for(let i=0;i<90;i++){
        const a = i*2.4+p;
        c.font = 'bold '+(20+i%36)+'px Arial';
        c.fillText('SHABABNEWS'[i%10],420+Math.cos(a)*(290+scatter*(i%17)*32),630+Math.sin(a)*(470+scatter*(i%15)*22));
      }
      c.globalAlpha = 1;
    }
  }
  function schedule(){if(!frame) frame=requestAnimationFrame(render);}
  function move(e:PointerEvent){
    if(media.matches || e.pointerType!=='mouse') return;
    x=e.clientX/innerWidth-.5; y=e.clientY/innerHeight-.5; schedule();
  }
  function jump(e:MouseEvent){
    const i=buttons.indexOf(e.currentTarget as HTMLButtonElement);
    window.scrollTo({top:scrollY+root.getBoundingClientRect().top+i*(root.offsetHeight-stage.offsetHeight)/3,behavior:'smooth'});
  }
  buttons.forEach(b=>b.addEventListener('click',jump));
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  stage.addEventListener('pointermove',move);
  media.addEventListener('change',schedule);
  render();
  return ()=>{
    cancelAnimationFrame(frame);
    photos.forEach(image=>{image.onload=null;});
    buttons.forEach(b=>b.removeEventListener('click',jump));
    window.removeEventListener('scroll',schedule);
    window.removeEventListener('resize',schedule);
    stage.removeEventListener('pointermove',move);
    media.removeEventListener('change',schedule);
  };
}

export default function Edition(){
  const ref=useRef<HTMLElement>(null);
  useEffect(()=>animateEdition(ref.current!),[]);
  return (
    <section className="snEdition" ref={ref} aria-label="Shabab News through the years">
      <div className="snStage">
        <div className="snCopy">
          <small>SHABAB NEWS　 /　 LEBANON</small>
          <div className="snChapter">
            <h1>Turn the <br/>page<span>.</span></h1>
            <p>Since 2001, young people across North Lebanon have filled our pages with their stories.</p>
            <a href="/magazine">Read the magazine ↗</a>
          </div>
          <div className="snChapter" hidden>
            <h2>Beyond <br/>school<span>.</span></h2>
            <p>Find a campus, explore university life and meet the people shaping it.</p>
            <a href="/universities">Explore universities ↗</a>
          </div>
          <div className="snChapter" hidden>
            <h2>Your next <br/>move<span>.</span></h2>
            <p>Ask Farah about your studies, career choices and the skills you want to build.</p>
            <a href="/chatbot">Ask Farah ↗</a>
          </div>
          <div className="snChapter" hidden>
            <h2>In your <br/>pocket<span>.</span></h2>
            <p>Take Shabab News with you, from the morning commute to the last class of the day.</p>
            <a href="https://apps.apple.com/us/app/shabab-news/id6775060687">App Store ↗</a> <a href="https://play.google.com/store/apps/details?id=com.firasmawlawi.shababnews">Google Play ↗</a>
          </div>
        </div>
        <a className="snArt" href="/magazine" aria-label="Browse magazine covers"><canvas width="1800" height="1600"/></a>
        <div className="snBar">
          <div><button aria-label="Magazine cover">01</button><button aria-label="Graduation">02</button><button aria-label="Student tools">03</button><button aria-label="Mobile app">04</button></div>
          <a href="#latest-news">Latest news ↓</a>
        </div>
      </div>
    </section>
  );
}
