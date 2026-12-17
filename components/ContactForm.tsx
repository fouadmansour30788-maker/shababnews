'use client';

import {useState} from 'react';

export default function ContactForm(){
  const [draft,setDraft]=useState(false);
  return <form className="contact-form-glass" onSubmit={e=>{
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    const topic=String(data.get('Topic'));
    const address=topic==='News Submission'?'article@shababnews.net':'Info@shababnews.net';
    const body=Array.from(data.entries()).filter(([,v])=>v).map(([k,v])=>k+' — '+v).join('\n');
    setDraft(true);
    window.location.href='mailto:'+address+'?subject='+encodeURIComponent(topic)+'&body='+encodeURIComponent(body);
  }}>
    <h3 style={{fontSize:26,fontWeight:800,marginBottom:22}}>Write to the team</h3>
    <label className="form-grp">Topic<select name="Topic" className="form-inp">
      <option>General enquiry</option><option>News Submission</option><option>School or university listing</option><option>Advertising</option>
    </select></label>
    <div className="form-row-2">
      <label className="form-grp">Full name<input name="Name" autoComplete="name" required className="form-inp"/></label>
      <label className="form-grp">Email<input name="Email" type="email" autoComplete="email" required className="form-inp"/></label>
    </div>
    <div className="form-row-2">
      <label className="form-grp">Phone (optional)<input name="Phone" type="tel" className="form-inp"/></label>
      <label className="form-grp">Age (optional)<input name="Age" type="number" min={1} className="form-inp"/></label>
    </div>
    <label className="form-grp">Message<textarea name="Message" rows={5} required maxLength={1200} className="form-inp"/></label>
    <button className="btn btn-accent btn-submit" type="submit">Prepare email ↗</button>
    <p role="status" style={{marginTop:16,fontSize:14}}>{draft?'Send the draft from your email app. If it did not open, copy your message to one of the addresses listed here.':'Review your message and add any photos in your email app before sending.'}</p>
  </form>
}
