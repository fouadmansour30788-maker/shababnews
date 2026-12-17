'use client';

import {useState} from 'react';
import Link from 'next/link';
import './editorial.css';

const items = [
  { src: '/news/n1.jpg', cat: 'Education', h: "Nos étudiants ont reçu un brevet du ministère de l'Économie et du Commerce du Liban", ex: "Une reconnaissance officielle pour l'excellence académique et entrepreneuriale de nos étudiants du nord du Liban.", d: 'May 30, 2025' },
  { src: '/news/n2.jpg', cat: 'Community', h: "L'association Bassma lance le festival de la famille — édition 2025", ex: 'A community celebration bringing families and schools together across Tripoli.', d: 'May 30, 2025' },
  { src: '/news/n3.jpg', cat: 'Achievement', h: 'Our super smart students receive national recognition', ex: 'Students from North Lebanon honoured at the national excellence awards.', d: 'May 29, 2025' },
  { src: '/news/n4.jpg', cat: 'Events', h: 'La dernière réunion du conseil des étudiants — compte-rendu officiel', ex: 'Resolutions and projects set for the 2025 academic year.', d: 'May 29, 2025' },
  { src: '/news/n5.jpg', cat: 'People', h: 'Congratulations to our dear colleague on this outstanding achievement', ex: 'A milestone moment celebrated by the whole Shababnews family.', d: 'May 28, 2025' },
  { src: '/news/n6.jpg', cat: 'Education', h: "Le début du trimestre d'été — inscriptions ouvertes dans toutes les universités", ex: 'Summer term registration is now open across North Lebanon universities.', d: 'May 26, 2025' },
];
const videos = [
  { id: 'cCXHL5eDLto', cat: 'AUB', title: 'AUB — Virtual Campus Tour' },
  { id: 'p6aolj7Z-dM', cat: 'LAU', title: 'LAU School of Engineering' },
  { id: 'YM5bVRky_J0', cat: 'NDU', title: 'NDU Robotics Competition' },
  { id: 'MSBIk6lghP8', cat: 'Balamand', title: 'University of Balamand — Student Documentary' },
  { id: '9lrqlQMumKk', cat: 'BAU', title: 'Life at Beirut Arab University' },
  { id: 'OQUrVNyIJ-o', cat: 'USEK', title: 'We Are Happy — from USEK' },
];

export default function Editorial(){
  const [story, selectStory]=useState(0);
  const [film, selectFilm]=useState(0);
  const [playing, play]=useState(false);
  const [draft, setDraft]=useState(false);
  const article=items[story];
  const video=videos[film];

  return <div className="snDesk">
    <section id="about-preview">
      <div className="deskWrap">
        <div className="deskRule">01　Our story <span>Tripoli, Lebanon</span></div>
        <div className="originSpread">
          <div className="deskIntro">
            <h2>Our first<br/>issue<span>.</span></h2>
            <p>In 2001, Firas Mawlawi founded Shabab News in North Lebanon. Every month, thousands of free copies reached students in schools and universities.</p>
            <p>Today, students can read the magazine online, explore campuses and prepare for their first job.</p>
            <div className="deskActions"><Link href="/about">Our history ↗</Link><Link href="/magazine">Read the magazine ↗</Link></div>
          </div>
          <div className="deskArchive">
            <div className="archivePaper" aria-hidden="true">2001</div>
            <figure>
              <video controls muted playsInline preload="metadata" poster="/j2.webp" src="/about-video.mp4" aria-label="About Shabab News"/>
              <figcaption>SHABAB NEWS　 /　 OUR STORY</figcaption>
            </figure>
          </div>
        </div>
        <div className="deskNumbers">{[['25','Years in print and online'],['500+','Published articles'],['50K+','Monthly readers'],['200+','Institutions']].map(([value,name])=><div key={name}><b>{value}</b>{name}</div>)}</div>
      </div>
    </section>
    <section id="latest-news">
      <div className="deskWrap">
        <div className="deskRule">02　From the archive <span>May 2025</span></div>
        <div className="deskHeading"><h2>Campus stories<span>.</span></h2><Link href="/news">All news ↗</Link></div>
        <div className="deskNews">
          <article key={story} aria-live="polite">
            <div className="deskPhoto" role="img" aria-label={article.h} style={{backgroundImage:'url('+article.src+')'}}/>
            <small>{article.cat}　 /　 {article.d}</small>
            <h3 dir="auto">{article.h}</h3><p>{article.ex}</p>
            <div className="deskControls">
              <button aria-label="Previous story" onClick={()=>selectStory((story+items.length-1)%items.length)}>←</button>
              <span>0{story+1} / 0{items.length}</span>
              <button aria-label="Next story" onClick={()=>selectStory((story+1)%items.length)}>→</button>
            </div>
          </article>
          <div className="storyIndex">{items.map((item,i)=><button key={item.src} aria-pressed={story===i} onClick={()=>selectStory(i)}>
            <span>0{i+1}</span><div><small>{item.cat}</small>{item.h}</div>
          </button>)}</div>
        </div>
      </div>
    </section>
    <section id="videos">
      <div className="deskWrap">
        <div className="deskRule">03　Video library <span>06 films</span></div>
        <div className="deskHeading"><h2>On campus<span>.</span></h2><a href="https://www.youtube.com/channel/UCrMNx1UrIb9fPvQarhq6hoA" target="_blank" rel="noreferrer">YouTube ↗</a></div>
        <div className="filmLayout">
          <div>
            <div className="deskScreen">
              {playing?<iframe key={video.id} src={'https://www.youtube-nocookie.com/embed/'+video.id+'?autoplay=1&rel=0'} title={video.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/>:
              <button aria-label={'Play '+video.title} style={{backgroundImage:'linear-gradient(#001c2430,#001c2466),url(https://img.youtube.com/vi/'+video.id+'/hqdefault.jpg),url(/j2.webp)'}} onClick={()=>play(true)}><span>▶</span></button>}
            </div>
            <div className="filmCaption"><b>{video.title}</b><a href={'https://www.youtube.com/watch?v='+video.id} target="_blank" rel="noreferrer">Open video ↗</a></div>
          </div>
          <div className="filmIndex">{videos.map((v,i)=><button key={v.id} aria-pressed={film===i} onClick={()=>{selectFilm(i);play(true)}}><span>{film===i?'▶':'0'+(i+1)}</span>{v.title}</button>)}</div>
        </div>
      </div>
    </section>
    <section id="contact-preview">
      <div className="deskWrap">
        <div className="deskRule">04　Contact <span>Shabab News</span></div>
        <div className="deskContact">
          <div>
            <h2>What’s your<br/>story<span>?</span></h2>
            <p>Tell us about a student project, a campus event or someone we should interview.</p>
            <a href="mailto:Info@shababnews.net">Info@shababnews.net</a>
            <p><a href="tel:+9616625004">06 625 004</a> · <a href="tel:+9613901029">03 901 029</a> · <a href="tel:+96176901029">76 901 029</a></p>
            <p>Marmaroun Street, facing Trust<br/>Ground floor, Tripoli, Lebanon</p>
            <div className="deskActions"><a href="https://www.facebook.com/shababnewslb">Facebook ↗</a><a href="https://www.instagram.com/shababnews/">Instagram ↗</a><a href="https://www.youtube.com/channel/UCrMNx1UrIb9fPvQarhq6hoA">YouTube ↗</a></div>
          </div>
          <form onSubmit={e=>{
            e.preventDefault();
            const fields=new FormData(e.currentTarget);
            const body=Array.from(fields.entries()).map(([k,v])=>k+' — '+v).join('\n');
            setDraft(true);
            window.location.href='mailto:Info@shababnews.net?subject=Story%20for%20Shabab%20News&body='+encodeURIComponent(body);
          }}>
            <small>To　 /　 The editorial team</small>
            <div className="deskFields">
              <label>Full name<input name="Name" autoComplete="name" required/></label>
              <label>Email<input name="Email" type="email" autoComplete="email" required/></label>
              <label>Phone (optional)<input name="Phone" type="tel" autoComplete="tel"/></label>
              <label>Age (optional)<input name="Age" min="1" type="number"/></label>
            </div>
            <label>Message<textarea name="Message" rows={4} maxLength={1200} required/></label>
            <button type="submit">Prepare email ↗</button>
            <p role="status">{draft?'Send the draft in your email app. If it didn’t open, copy your message to Info@shababnews.net.':'You can review and send your message in your email app.'}</p>
          </form>
        </div>
      </div>
    </section>
  </div>;
}
