import React,{useEffect,useRef,useState} from 'react';
import ProjectShowcase from './ProjectShowcase.jsx';

const originalArtwork=new Set(['delivery.webp','campus-banner.png','bi-dashboard.png']);
const cover=p=>'/projects/covers/'+p.cover;
const dest=p=>p.live||p.repo;
const targetProps={target:'_blank',rel:'noopener noreferrer'};
const label=p=>p.live?p.liveLabel:'View GitHub';
const pad=n=>String(n).padStart(2,'0');

function CaseLinks({p}){
 return <div className="link-row room-links"><a href={dest(p)} {...targetProps}>{label(p)} ↗</a>{p.live&&<a href={p.repo} {...targetProps}>GitHub ↗</a>}</div>;
}

/* The original portfolio's successive sticky cards, alternating composition
   and rotated image frames. Only content and destinations have changed. */
function ClassicStack({projects}){
 return <div className="classic-project-stack" aria-label="Data engineering projects">
 {projects.map((p,index)=><ClassicCard key={p.id} p={p} index={index}/>)}
 </div>;
}
function ClassicCard({p,index}){
 const [open,setOpen]=useState(false);
 return <article className="project-row project-v4" id={'project-'+p.id}>
  <div className="project-preview project-preview-v4" data-kind={p.id}>
   <span className="micro">SELECTED CASE / {pad(index+1)}</span>
   <a className="project-image-link" href={dest(p)} {...targetProps} aria-label={p.title+' — '+label(p)}><img className="project-cover" src={cover(p)} alt={(originalArtwork.has(p.cover)?'Project artwork: ':'Themed illustration: ')+p.title} loading="lazy"/></a>
   <div className="preview-label">{p.title}<span>↗</span></div>
   <small>{originalArtwork.has(p.cover)?'Project source artwork':'Editorial illustration · not a project screenshot'}</small>
  </div>
  <div className="project-copy"><span className="eyebrow">{p.status}</span>
   <h3><a href={dest(p)} {...targetProps}>{p.title} ↗</a></h3><p>{p.problem}</p>
   {p.metric&&<div className="metric">{p.metric}</div>}
   <div className="project-facts"><span>WHAT I BUILT</span><p>{p.method}</p><span>WHY IT MATTERS</span><p>{p.impact}</p></div>
   <p className="micro project-stack">{p.tech}</p>
   <div className="link-row"><a href={dest(p)} {...targetProps}>{label(p)} ↗</a>{p.live&&<a href={p.repo} {...targetProps}>GitHub ↗</a>}<button className="text-button project-more" onClick={()=>setOpen(v=>!v)} aria-expanded={open}>{open?'Less info −':'More info +'}</button></div>
   {open&&<div className="project-expanded"><strong>Project overview</strong><p>{p.problem} {p.method} {p.impact}</p></div>}
  </div>
 </article>;
}

/* CSS 3D coverflow: persistent cards rotate into the center instead of
   remounting a shared slide. Side cards select; the central banner launches. */
function AICoverflow({projects}){
 const [index,setIndex]=useState(0);
 const [details,setDetails]=useState(false);
 const pointer=useRef(null);
 const count=projects.length,p=projects[index];
 const choose=i=>{setIndex((i+count)%count);setDetails(false)};
 const pos=i=>{let d=(i-index+count)%count;if(d>count/2)d-=count;return d};
 const onKey=e=>{
  if(e.target.tagName==='SELECT'||e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==='ArrowLeft'){e.preventDefault();choose(index-1)}
  else if(e.key==='ArrowRight'){e.preventDefault();choose(index+1)}
 };
 return <section className="coverflow-room" aria-label="AI project coverflow" onKeyDown={onKey}>
  <div className="room-project-heading"><div><h2>Selected projects</h2><p>{count} projects · choose a cover to explore</p></div><label className="coverflow-select"><span className="micro">Jump to project</span><select value={index} onChange={e=>choose(Number(e.target.value))} aria-label="Jump to AI project">{projects.map((q,i)=><option key={q.id} value={i}>{q.title}</option>)}</select></label></div>
  <div className="coverflow-stage" role="group" aria-roledescription="carousel" aria-label="AI project covers" onTouchStart={e=>{pointer.current=[e.changedTouches[0].clientX,e.changedTouches[0].clientY]}} onTouchEnd={e=>{
   if(!pointer.current)return;const [x,y]=pointer.current,t=e.changedTouches[0],dx=t.clientX-x,dy=t.clientY-y;pointer.current=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.4)choose(index+(dx<0?1:-1));
  }}>
  {projects.map((q,i)=>{
   const d=pos(i),active=d===0,visible=Math.abs(d)<=2;
   return <div key={q.id} className={'flow-card'+(active?' active':'')+(!visible?' flow-hidden':'')} style={{'--flow-x':d,'--flow-depth':Math.abs(d),'--flow-yaw':active?0:d>0?-48:48,zIndex:5-Math.abs(d)}} aria-hidden={!visible}>
    {active?<a href={dest(q)} {...targetProps} className="flow-art" aria-label={q.title+' — '+label(q)}><img src={cover(q)} alt={q.title} loading="eager"/><span className="flow-launch" aria-hidden="true">↗</span></a>:<button type="button" className="flow-art" tabIndex={visible?0:-1} onClick={()=>choose(i)} aria-label={'Select '+q.title}><img src={cover(q)} alt="" loading="lazy"/></button>}
    <div className="flow-card-label"><span>{pad(i+1)} / {pad(count)}</span><strong>{q.title}</strong></div>
   </div>
  })}
  </div>
  <div className="flow-controls"><button type="button" className="slide-button" onClick={()=>choose(index-1)} aria-label="Previous AI project">←</button><div className="flow-progress" aria-live="polite">{pad(index+1)} / {pad(count)}<div><span style={{width:100*(index+1)/count+'%'}}/></div></div><button type="button" className="slide-button slide-next" onClick={()=>choose(index+1)} aria-label="Next AI project">→</button></div>
  <div className="flow-detail" key={p.id}>
   <div><span className="eyebrow">{p.status}</span><h3>{p.title}</h3><p>{p.problem}</p><div className="project-tech">{p.tech.split(' · ').map(t=><span key={t}>{t}</span>)}</div></div>
   <div><div className="project-facts"><span>WHAT I BUILT</span><p>{p.method}</p></div><CaseLinks p={p}/><button type="button" aria-expanded={details} className="text-button" onClick={()=>setDetails(v=>!v)}>{details?'Hide impact −':'Project impact +'}</button>{details&&<p className="flow-impact">{p.impact}</p>}<small className="cover-credit">{originalArtwork.has(p.cover)?'Project source artwork':'Themed project illustration'}</small></div>
  </div>
 </section>
}

/* Forward-deployed room: browsable launch gallery with filtering, expandable
   project dossiers, and individual reveal/tilt effects. */
function DeploymentGallery({projects}){
 const [filter,setFilter]=useState('all');
 const [open,setOpen]=useState(null);
 const subset=projects.filter(p=>filter==='all'||(filter==='live'?Boolean(p.live):!p.live));
 return <section className="deployment-room" aria-label="Forward deployed engineering projects">
  <div className="room-project-heading"><div><h2>Projects & applications</h2><p>{subset.length} of {projects.length} projects</p></div>
   <div className="deployment-filters" aria-label="Filter project destinations">{[['all','All projects'],['live','Live demos'],['repo','GitHub']].map(([id,name])=><button type="button" className={filter===id?'is-active':''} aria-pressed={filter===id} key={id} onClick={()=>{setFilter(id);setOpen(null)}}>{name}</button>)}</div></div>
   <div className="deployment-grid" key={filter}>
   {subset.map((p,i)=><DeploymentCard key={p.id} p={p} index={i} open={open===p.id} toggle={()=>setOpen(v=>v===p.id?null:p.id)}/>)}
   </div>
 </section>
}
function DeploymentCard({p,index,open,toggle}){
 const node=useRef(null);const [visible,setVisible]=useState(false);
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){setVisible(true);return;}
  const observer=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){setVisible(true);observer.disconnect()}},{threshold:.08});
  observer.observe(node.current);return()=>observer.disconnect();
 },[]);
 return <article className={'deployment-card'+(visible?' deployment-visible':'')+(open?' deployment-open':'')} ref={node} style={{'--deploy-delay':(index%3)*90+'ms'}}>
  <a className="deployment-cover" href={dest(p)} {...targetProps} aria-label={p.title+' — '+label(p)}><img src={cover(p)} alt={(originalArtwork.has(p.cover)?'Project artwork: ':'Themed illustration: ')+p.title} loading="lazy"/><span className="deployment-go" aria-hidden="true">↗</span></a>
  <div className="deployment-copy"><span className="eyebrow">{p.status}</span><h3><a href={dest(p)} {...targetProps}>{p.title}</a></h3><p>{p.problem}</p>
  <div className="project-tech">{p.tech.split(' · ').slice(0,5).map(t=><span key={t}>{t}</span>)}</div><CaseLinks p={p}/>
  <button type="button" className="deployment-toggle" aria-expanded={open} onClick={toggle}>{open?'Close project details −':'Explore project details +'}</button>
  <div className="deployment-dossier" inert={!open} aria-hidden={!open}><div><div className="project-facts"><span>WHAT I BUILT</span><p>{p.method}</p><span>WHY IT MATTERS</span><p>{p.impact}</p></div></div></div><small className="cover-credit">{originalArtwork.has(p.cover)?'Project source artwork':'Themed project illustration'}</small></div>
 </article>
}

export default function ProjectRooms({role,projects}){
 if(role.id==='engineer')return <ClassicStack projects={projects}/>;
 if(role.id==='ai')return <AICoverflow projects={projects}/>;
 if(role.id==='forward')return <DeploymentGallery projects={projects}/>;
 return <ProjectShowcase role={role} projects={projects}/>;
}
