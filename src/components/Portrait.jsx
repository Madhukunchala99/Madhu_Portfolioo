import React from 'react';
/** Original home photo frame with aligned transparent layers.
 * No polygon or rectangular background can cut off hair, shoulders or hands. */
export default function Portrait(){
 const move=e=>{
  const r=e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--px', `${e.clientX-r.left}px`);
  e.currentTarget.style.setProperty('--py', `${e.clientY-r.top}px`);
 };
 const clear=e=>{
  e.currentTarget.style.setProperty('--px','-500px');
  e.currentTarget.style.setProperty('--py','-500px');
 };
 return <div className="portrait-frame precise-portrait" tabIndex={0} onPointerMove={move} onPointerLeave={clear} aria-label="Professional portrait — move the pointer over face or body to reveal color">
   <img src="/images/profile-cutout.png" width={1122} height={1402} alt="Professional portrait of Kunchala Venkata Madhu"/>
   <img className="portrait-color" src="/images/profile-cutout.png" width={1122} height={1402} alt="" aria-hidden="true"/>
   <span className="portrait-label">K. V. MADHU / 2026</span>
 </div>;
}
