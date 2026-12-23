import React,{useState,useRef,useEffect} from 'react';
import ProjectCard from './ProjectCard.jsx';

/** A single accessible slide viewer. The doors retain one common entrance;
 * the role-specific CSS gives each room a different slide transition. */
export default function ProjectShowcase({role,projects}){
 const [index,setIndex]=useState(0),[direction,setDirection]=useState(1),[all,setAll]=useState(false);
 const rail=useRef(null),touch=useRef(null),suppressClick=useRef(false);
 const count=projects.length,selected=projects[index];
 const choose=(value,dir)=>{
  const next=(value+count)%count;
  if(next===index)return;
  setDirection(dir??(next>index?1:-1));setIndex(next);
 };
 useEffect(()=>{
  const r=rail.current,button=r?.querySelector('[aria-current="true"]');
  if(!r||!button)return;
  const left=button.offsetLeft+button.offsetWidth/2-r.clientWidth/2;
  r.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 },[index]);
 const keyDown=e=>{
   if(all||e.altKey||e.ctrlKey||e.metaKey)return;
   if(e.key==='ArrowRight'){e.preventDefault();choose(index+1,1)}
   else if(e.key==='ArrowLeft'){e.preventDefault();choose(index-1,-1)}
 };
 const start=e=>{const t=e.changedTouches[0];touch.current={x:t.clientX,y:t.clientY};suppressClick.current=false};
 const end=e=>{
   if(!touch.current)return;
   const t=e.changedTouches[0],dx=t.clientX-touch.current.x,dy=t.clientY-touch.current.y;
   if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.35){suppressClick.current=true;choose(index+(dx<0?1:-1),dx<0?1:-1)}
   touch.current=null;
 };
 if(!selected)return null;
 return <section className={'project-showcase showcase-'+role.id} aria-label={role.title+' project collection'} onKeyDown={keyDown}>
  <div className="showcase-heading">
   <div><h2>Selected projects</h2><p>{count} projects</p></div>
   <button type="button" className="showcase-toggle" onClick={()=>setAll(v=>!v)} aria-expanded={all}>{all?'Slide view':'View all projects'} <span aria-hidden="true">{all?'−':'+'}</span></button>
  </div>
  {!all?<div className="showcase-view">
    <div className="slide-stage" role="group" aria-roledescription="carousel" aria-label="Project slides" onTouchStart={start} onTouchEnd={end} onClickCapture={e=>{if(suppressClick.current){e.preventDefault();e.stopPropagation();suppressClick.current=false}}}>
     <div key={selected.id} className="slide-motion" style={{'--direction':direction}}>
      <ProjectCard p={selected} index={index} featured/>
     </div>
    </div>
    <div className="slide-controls">
      <div className="slide-count" aria-live="polite"><strong>{String(index+1).padStart(2,'0')}</strong><span> / {String(count).padStart(2,'0')}</span></div>
      <div className="slide-progress" role="progressbar" aria-label="Project position" aria-valuenow={index+1} aria-valuemin={1} aria-valuemax={count}><span style={{width:((index+1)/count*100)+'%'}}/></div>
      <button className="slide-button slide-prev" type="button" onClick={()=>choose(index-1,-1)} aria-label="Previous project"><span aria-hidden="true">←</span></button>
      <button className="slide-button slide-next" type="button" onClick={()=>choose(index+1,1)} aria-label="Next project"><span aria-hidden="true">→</span></button>
    </div>
    <div className="project-rail" ref={rail} aria-label="Choose a project">
     {projects.map((p,i)=><button className="rail-project" key={p.id} type="button" aria-current={i===index?'true':undefined} aria-label={'Select '+p.title} onClick={()=>choose(i)}>
       <span className="rail-thumb"><img src={'/projects/covers/'+p.cover} alt="" loading="lazy"/></span>
       <span>{p.title}</span>
     </button>)}
    </div>
  </div>:<div className="all-projects" aria-label="All projects">{projects.map((p,i)=><ProjectCard key={p.id} p={p} index={i}/>)}</div>}
 </section>;
}
