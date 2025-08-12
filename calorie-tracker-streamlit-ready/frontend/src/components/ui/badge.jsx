
import React from 'react';
export function Badge({children, className=''}){ return <span className={'badge '+className} style={{padding:'4px 8px',borderRadius:8,background:'#eef2ff',fontWeight:600}}>{children}</span> }
export default Badge
