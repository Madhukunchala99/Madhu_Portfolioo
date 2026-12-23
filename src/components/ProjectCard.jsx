import React,{useEffect,useRef,useState} from 'react';

const sourceFor=p=>'/projects/covers/'+p.cover;
const originalArtwork=new Set(['delivery.webp','campus-banner.png','bi-dashboard.png']);
export default function ProjectCard({p,index,featured=false}){
 const ref=useRef(null),[visible,setVisible]=useState(false),[open,setOpen]=useState(false);
 const destination=p.live||p.repo;
 const tilt=e=>{
   if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   const r=e.currentTarget.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   e.currentTarget.style.setProperty('--rotate-x',(-y*7)+'deg');
   e.currentTarget.style.setProperty('--rotate-y',(x*9)+'deg');
   e.currentTarget.style.setProperty('--glint-x',((x+.5)*100)+'%');
   e.currentTarget.style.setProperty('--glint-y',((y+.5)*100)+'%');
 };
 const reset=e=>{e.currentTarget.style.setProperty('--rotate-x','0deg');e.currentTarget.style.setProperty('--rotate-y','0deg')};

 useEffect(()=>{
   if(!ref.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){setVisible(true);return;}
   const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setVisible(true);observer.disconnect();}},{threshold:.12});
   observer.observe(ref.current);return()=>observer.disconnect();
 },[]);
 return <article ref={ref} className={'project-row project-v5'+(featured?' featured-project':'')+(visible?' project-visible':'')} id={'project-'+p.id} style={{'--card-i':index%3,'--card-delay':(index%3)*65+'ms'}}>
  <a className={'project-banner '+(originalArtwork.has(p.cover)?'original-art':'editorial-artwork')} onPointerMove={tilt} onPointerLeave={reset} href={destination} target="_blank" rel="noopener noreferrer" aria-label={p.title+' — '+(p.live?p.liveLabel:'View GitHub repository')}>
    <img src={sourceFor(p)} alt={originalArtwork.has(p.cover)?'Project artwork for '+p.title:'Concept illustration for '+p.title} loading={index<2?'eager':'lazy'}/>
    <div className="banner-shade" aria-hidden="true"/><div className="banner-glint" aria-hidden="true"/>
    <div className="banner-content"><span>{p.live?(p.liveLabel==='Explore live API docs'?'LIVE API':'LIVE PROJECT'):'GITHUB PROJECT'}</span><h3>{p.title}</h3></div>
    <span className="banner-arrow" aria-hidden="true"><i/></span>
  </a>
  <div className="project-copy">
    <span className="eyebrow">{p.status}</span>
    <p>{p.problem}</p>
    {p.metric&&<div className="metric">{p.metric}</div>}
    <div className="project-tech">{p.tech.split(' · ').map(t=><span key={t}>{t}</span>)}</div>
    <div className="link-row">
      <a className="project-primary-link" href={destination} target="_blank" rel="noopener noreferrer">{p.live?p.liveLabel:'View GitHub'} <span className="link-arrow" aria-hidden="true">→</span></a>
      {p.live&&<a href={p.repo} target="_blank" rel="noopener noreferrer">GitHub →</a>}
      <button className="text-button project-more" type="button" aria-expanded={open} aria-controls={'detail-'+p.id} onClick={()=>setOpen(v=>!v)}>{open?'Less info −':'Details +'}</button>
    </div>
    {open&&<div className="project-expanded" id={'detail-'+p.id}><div className="project-facts"><span>WHAT I BUILT</span><p>{p.method}</p><span>WHY IT MATTERS</span><p>{p.impact}</p></div></div>}
    <small className="cover-credit">{originalArtwork.has(p.cover)?'Project source artwork':'Themed project illustration'}</small>
  </div>
 </article>
}
