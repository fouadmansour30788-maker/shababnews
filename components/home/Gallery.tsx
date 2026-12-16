'use client';
import {useEffect,useRef} from 'react';
import './gallery.css';

// Ray intersections with the corridor, including the virtual walls below the floor.
const shader = `
precision highp float;
uniform sampler2D album;
uniform vec2 size;
uniform float travel, sway;
void main(){
  vec2 ray=(gl_FragCoord.xy-size*.5)/size.y;
  ray.x*=max(1.,size.y/size.x);
  float side=sign(ray.x);
  float z=(2.15-side*sway)/max(abs(ray.x),.0001);
  float y=ray.y*z;
  float endZ=20.*(1.-travel);
  float ground=1.6/max(.0001,-ray.y);
  float roof=1.95/max(.0001,ray.y);
  if(min(z,min(ground,roof))>endZ) discard;
  float fall=exp(-.082*z);
  bool mirror=ground<z;
  float Y=mirror?-3.2-y:y;
  float row=floor((1.95-Y)/1.18);
  float offset=(z+20.*travel)/1.95+.27*row;
  vec2 uv=vec2(fract(offset),fract((1.95-Y)/1.18));
  if(side<0.) uv.x=1.-uv.x;
  float id=mod(floor(offset)+5.*row+(side<0.?7.:0.),16.);
  vec2 cell=vec2(mod(id,4.),floor(id/4.));
  vec2 q=(cell+clamp((uv-.025)/.95,.01,.99))*.25;
  vec3 photo=texture2D(album,q).rgb;
  float edge=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)*.65);
  vec3 col=vec3(.022,.036,.064);
  if(edge>.022 && row>=0. && row<3. && z<endZ)
    col+=photo*fall*1.21;
  if(roof<z){
    float x=abs(ray.x*roof+sway);
    float lamp=abs(x-1.56);
    col+=vec3(1.,.76,.51)*(exp(-lamp*9.)*.24+1.4*exp(-lamp*140.))*step(.18,fract((roof+20.*travel)/3.));
  }
  if(mirror){
    float a=abs(ray.x*ground+sway);
    float seam=min(abs(fract(a)-.5),abs(fract(ground+20.*travel)-.5));
    col=col*.32+vec3(.035,.05,.079)+vec3(.065,.14,.16)*exp(-a*2.);
    col+=vec3(.62,.34,.16)*smoothstep(.58,1.,travel)*exp(-a);
    col*=.65+.35*smoothstep(.0,.01,seam);
  }
  gl_FragColor=vec4(col,1.);
}`;

function corridor(canvas:HTMLCanvasElement,refresh:()=>void){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false});
  if(!gl) return;
  const program=gl.createProgram()!;
  for(const [type,code] of [[gl.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}'],[gl.FRAGMENT_SHADER,shader]] as const){
    const s=gl.createShader(type)!;
    gl.shaderSource(s,code);
    gl.compileShader(s);
    gl.attachShader(program,s);
    gl.deleteShader(s);
  }
  gl.linkProgram(program);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return;}
  gl.useProgram(program);
  const buffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const pos=gl.getAttribLocation(program,'v');
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
  const texture=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,texture);
  for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  const [size,travel,sway]=['size','travel','sway'].map(k=>gl.getUniformLocation(program,k));
  const photo=new Image();
  let ready=false;
  photo.onload=()=>{
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,photo);
    ready=true;
    refresh();
  };
  photo.src='/atlas.webp';
  return {
    draw(t:number,x:number){
      if(!ready||gl.isContextLost())return false;
      const scale=Math.min(devicePixelRatio,1.5,1920/canvas.clientWidth);
      const w=Math.round(canvas.clientWidth*scale),h=Math.round(canvas.clientHeight*scale);
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
      gl.viewport(0,0,w,h);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(size,w,h);
      gl.uniform1f(travel,t);
      gl.uniform1f(sway,x*.18);
      gl.drawArrays(gl.TRIANGLES,0,3);
      return true;
    },
    dispose(){photo.onload=null;gl.deleteTexture(texture);gl.deleteBuffer(buffer);gl.deleteProgram(program);}
  };
}

export default function Gallery(){
  const ref=useRef<HTMLElement>(null);
  useEffect(()=>{
    const root=ref.current!;
    const stage=root.querySelector<HTMLElement>('.gStage')!;
    const canvas=root.querySelector('canvas')!;
    const poster=root.querySelector<HTMLElement>('.gPoster')!;
    const door=root.querySelector<HTMLElement>('.gDoor')!;
    const copy=root.querySelector<HTMLElement>('.gLead')!;
    const title=root.querySelector<HTMLElement>('.gTitle')!;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0,x=0;
    const gpu=reduce.matches?undefined:corridor(canvas,schedule);
    const ease=(p:number)=>{const t=Math.max(0,Math.min(1,p));return t*t*(3-2*t)};
    function render(){
      frame=0;
      const r=root.getBoundingClientRect();
      if(reduce.matches){copy.inert=false;return;}
      if(r.bottom<0||r.top>innerHeight)return;
      const p=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-stage.clientHeight)));
      const t=ease(p/.58), out=ease((p-.44)/.19), enter=ease((p-.73)/.27);
      const mobile=stage.clientWidth<stage.clientHeight;
      const show=ease((p-.49)/.1)*(1-ease((p-.73)/.09));
      const fade=1-ease((p-.06)/.18);
      const web=t<1 && gpu?.draw(t,x);
      canvas.style.opacity=web?'1':'0';
      poster.style.opacity=web?'0':String(1-out);
      poster.style.setProperty('--travel',String(t));
      poster.style.perspectiveOrigin=(50+x*4)+'% 50%';
      copy.style.opacity=String(fade);
      copy.inert=fade<.1;
      copy.style.transform='translateY('+(-p*30+'vh')+')';
      title.style.opacity=String(show);
      const s=.12+.88*out;
      const w=Math.min(stage.clientWidth*(mobile ? 0.53:.27),stage.clientHeight*.48);
      const h=stage.clientHeight*(mobile ? 0.47:.65);
      const zoom=1+enter*(Math.max(stage.clientWidth/w,stage.clientHeight/h)*1.12-1);
      door.style.width=w*s*zoom+'px';
      door.style.height=h*s*zoom+'px';
      door.style.left=50+(mobile?0:21)*out*(1-enter)+'%';
      door.style.top=50+(mobile?-9:4)*out*(1-enter)+'%';
      door.style.transform='translate(-50%,-50%) perspective(1400px) rotateY('+((x*4-12)*out*(1-enter))+'deg)';
      stage.style.setProperty('--open',String(out));
      stage.style.setProperty('--enter',String(enter));
      stage.style.setProperty('--dim',String(1-ease((p-.28)/.25)));
      stage.style.setProperty('--light',String(1-ease((p-.9)/.1)));
      stage.style.pointerEvents=p>=.99?'none':'';
      stage.style.opacity=String(1-ease((p-.92)/.08));
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(render)}
    function move(e:PointerEvent){if(e.pointerType==='mouse'){x=e.clientX/innerWidth-.5;schedule()}}
    render();
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    stage.addEventListener('pointermove',move);
    reduce.addEventListener('change',schedule);
    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      stage.removeEventListener('pointermove',move);
      reduce.removeEventListener('change',schedule);
      gpu?.dispose();
    };
  },[]);
  function go(end:boolean){
    const root=ref.current!;
    const y=end?root.offsetHeight+parseFloat(getComputedStyle(root).marginBottom):(root.offsetHeight-root.firstElementChild!.clientHeight)*.65;
    window.scrollTo({top:scrollY+root.getBoundingClientRect().top+y,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  return <section ref={ref} className="galleryIntro" aria-label="Shabab News gallery">
    <div className="gStage">
      <div className="gSky"/>
      <div className="gDoor"><div/></div>
      <div className="gPoster" aria-hidden="true">
        {[-1,1].map(side=><div key={side} className="gWall" style={{left:'calc(50% + '+side*39+'vmin)'}}>
          {Array.from({length:16},(_,i)=><i key={i} style={{
            transform:'translateZ(calc(var(--travel,0) * 540vmin - '+(i*36-64)+'vmin)) rotateY('+(-side*90)+'deg)',
            backgroundPosition:((i+(side===1?2:0))%4)*100/3+'% 50%'
          }}/>)}
        </div>)}
      </div>
      <canvas aria-hidden="true"/>
      <div className="gLead">
        <small>SHABAB NEWS　 /　 SINCE 2001</small>
        <h1>Stories that<br/>shape tomorrow.</h1>
        <button onClick={()=>go(false)}>Explore　↓</button>
      </div>
      <div className="gTitle">Step into<br/>your future.</div>
      <button className="gSkip" onClick={()=>go(true)}>Student Journey　↓</button>
    </div>
  </section>
}
