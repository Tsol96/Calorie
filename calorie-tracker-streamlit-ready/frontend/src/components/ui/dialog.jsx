
import React from 'react';
export function Dialog({children, open}){ if(!open) return null; return <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.4)',display:'flex',alignItems:'center',justifyContent:'center'}}>{children}</div> }
export function DialogContent({children, className=''}){ return <div className={'card '+className} style={{maxWidth:700}}>{children}</div> }
export function DialogHeader({children}){ return <div style={{borderBottom:'1px solid #f1f5f9',padding:12}}>{children}</div> }
export function DialogTitle({children}){ return <h3>{children}</h3> }
export function DialogFooter({children}){ return <div style={{display:'flex',gap:8,justifyContent:'flex-end',padding:12}}>{children}</div> }
export default Dialog
