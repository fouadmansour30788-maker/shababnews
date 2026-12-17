'use client';

import {useEffect,useRef,useState} from 'react';
import './cinema.css';

const videos = [
  { id: 'cCXHL5eDLto', cat: 'AUB', title: 'AUB — Virtual Campus Tour' },
  { id: 'p6aolj7Z-dM', cat: 'LAU', title: 'LAU School of Engineering' },
  { id: 'YM5bVRky_J0', cat: 'NDU', title: 'NDU Robotics Competition' },
  { id: 'MSBIk6lghP8', cat: 'Balamand', title: 'University of Balamand — Student Documentary' },
  { id: '9lrqlQMumKk', cat: 'BAU', title: 'Life at Beirut Arab University' },
  { id: 'OQUrVNyIJ-o', cat: 'USEK', title: 'We Are Happy — from USEK' },
];


const wrap=(n:number)=>(n%videos.length+videos.length)%videos.length;
export default function Cinema(){
  const root=useRef<HTMLElement>(null);
  const reel=useRef<HTMLCanvasElement>(null);
  const modal=useRef<HTMLDialogElement>(null);
  const [film,setFilm]=useState(0);
  const [playing,play]=useState(false);
  const [entered,enter]=useState(false);
  const start=useRef(0);
  const video=videos[film];
  function jump(i:number){
    const el=root.current!;
    const index=wrap(i);
    setFilm(index);
    const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const range=el.offsetHeight-el.firstElementChild!.clientHeight;
    if(!still)window.scrollTo({top:scrollY+el.getBoundingClientRect().top+range*(.43+.105*index),behavior:'smooth'});
  }
  function open(){play(true);modal.current?.showModal()}
  useEffect(()=>{
    const host=root.current!,canvas=reel.current!,stage=host.firstElementChild as HTMLElement;
    const ctx=canvas.getContext('2d')!;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0;
    const images=videos.map((v,i)=>{
      const img=new Image();
      img.onload=schedule;
      img.onerror=()=>{img.onerror=null;img.src='/j'+i+'.webp'};
      img.src='https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg';
      return img;
    });
    const clamp=(x:number)=>Math.min(1,Math.max(0,x));
    const ease=(x:number)=>clamp(x)**2*(3-2*clamp(x));
    function draw(){
      frame=0;
      const rect=host.getBoundingClientRect();
      if(rect.bottom<0||rect.top>innerHeight)return;
      const p=reduced.matches?1:clamp(-rect.top/Math.max(1,rect.height-stage.clientHeight));
      const push=ease((p-.04)/.37);
      const reveal=ease((p-.225)/.18);
      enter(reveal>.65);
      stage.style.setProperty('--push',String(push));
      stage.style.setProperty('--reveal',String(reveal));
      stage.style.setProperty('--fade',String(1-ease((p-.03)/.16)));
      const position=reduced.matches?Number(canvas.dataset.selected||0):clamp((p-.43)/.525)*5;
      if(!reduced.matches)setFilm(Math.round(position));
      if(!reveal)return;
      const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
      if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
        canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
      }
      ctx.setTransform(d,0,0,d,0,0);
      ctx.clearRect(0,0,w,h);
      const width=Math.min(w*(w<720 ? .74:.39),h*1.1);
      // Project the film along a variable-depth curve, keeping the sprockets aligned.
      const step=Math.max(1,Math.ceil(w/1500));
      let u=position+.5;
      for(let dir=-1;dir<=1;dir+=2){
        u=position+.5;
        for(let x=w/2;dir<0?x>=-step:x<w;x+=dir*step){
          const t=x/w-.5;
          const depth=1-.35*Math.sin(t*6)-.28*t*t;
          const size=width*depth;
          const height=size*.79;
          const top=h*.49+Math.sin(7*t)*h*.065-height/2;
          const index=wrap(Math.floor(u)),img=images[index];
          const part=u-Math.floor(u);
          const hole=(part*14)%1;
          ctx.fillStyle='#151513';
          const sw=step+.5;
          if(hole>.2 && hole<.71){
            ctx.fillRect(x,top,sw,height*.035);
            ctx.fillRect(x,top+height*.08,sw,height*.84);
            ctx.fillRect(x,top+height*.965,sw,height*.035);
          }else ctx.fillRect(x,top,sw,height);
          if(img.naturalWidth && part>.016 && part<.984){
            const crop=Math.min(img.naturalWidth,img.naturalHeight*1.63);
            ctx.drawImage(img,(img.naturalWidth-crop)/2+(part-.016)/.968*crop,(img.naturalHeight-crop/1.63)/2,sw*crop/size,crop/1.63,x,top+.12*height,sw,.76*height);
          }
          ctx.fillStyle='rgba(0,0,0,'+Math.min(.4,Math.abs(t)*.67)+')';
          ctx.fillRect(x,top+.1*height,sw,.8*height);
          u+=dir*step/size;
        }
      }
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
    const observer=new ResizeObserver(schedule);
    observer.observe(canvas);
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    reduced.addEventListener('change',schedule);
    canvas.addEventListener('selectfilm',schedule);
    draw();
    return ()=>{
      observer.disconnect();cancelAnimationFrame(frame);
      images.forEach(i=>{i.onload=null;i.onerror=null});
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      reduced.removeEventListener('change',schedule);
      canvas.removeEventListener('selectfilm',schedule);
    };
  },[]);
  useEffect(()=>{reel.current?.dispatchEvent(new Event('selectfilm'))},[film]);
  return <section id="videos" ref={root} aria-label="Campus films">
    <div className="snCinema">
      <div className="lensIntro" inert={entered}>
        <div className="lensText">
          <small>SHABAB NEWS　 /　 FILMS</small>
          <h2>Through<br/>our lens<span>.</span></h2>
          <button onClick={()=>jump(0)}>Explore films　↓</button>
        </div>
        <div className="lensCamera" aria-hidden="true"/>
      </div>
      <div className="filmRoom" inert={!entered}
        onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();jump(film+(e.key==='ArrowRight'?1:-1))}}}>
        <div className="reelNav"><a href="https://www.youtube.com/channel/UCrMNx1UrIb9fPvQarhq6hoA" target="_blank" rel="noreferrer">Shabab News ↗</a>
          <span>0{film+1} / 06</span>
          <button aria-label="Previous film" onClick={()=>jump(film-1)}>←</button>
          <button aria-label="Next film" onClick={()=>jump(film+1)}>→</button>
        </div>
        <h2>Every frame tells a story<span>.</span></h2>
        <div className="reelTrack" onTouchStart={e=>{start.current=e.touches[0].clientX}} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>50)jump(film+(dx<0?1:-1))}}>
          <canvas ref={reel} data-selected={film} aria-hidden="true"/>
          <button className="reelPlay" aria-label={'Play '+video.title} onClick={open}>▶</button>
        </div>
        <div className="reelCaption" aria-live="polite">{video.title}</div>
        <div className="reelDots">{videos.map((v,i)=><button aria-label={'Select '+v.title} aria-pressed={film===i} key={v.id} onClick={()=>jump(i)}/>)}</div>
      </div>
    </div>
    <dialog className="reelDialog" ref={modal} onClose={()=>play(false)} aria-label={video.title}>
      <button aria-label="Close video" onClick={()=>modal.current?.close()}>×</button>
      {playing&&<iframe src={'https://www.youtube-nocookie.com/embed/'+video.id+'?autoplay=1&rel=0'} title={video.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/>}
      <a href={'https://www.youtube.com/watch?v='+video.id} target="_blank" rel="noreferrer">Watch on YouTube ↗</a>
    </dialog>
  </section>;
}
