
import React from 'react';
export function Select({children, value, onValueChange, className=''}){
  const handle = (e)=> onValueChange && onValueChange(e.target.value);
  return <select value={value} onChange={handle} className={'input '+className}>{children}</select>
}
export function SelectItem({children, value}){ return <option value={value}>{children}</option> }
export function SelectTrigger(){ return null }
export function SelectContent(){ return null }
export function SelectValue(){ return null }
export default Select
