
import React from 'react';
export function Progress({value=0, className=''}){
  const pct = Math.max(0, Math.min(100, value));
  return <div style={{background:'#eef2ff',borderRadius:8,height:10,width:'100%'}} className={className}><div style={{width: pct+'%',height:'100%',background:'linear-gradient(90deg,#10b981,#6366f1)',borderRadius:8}}></div></div>
}
export default Progress
