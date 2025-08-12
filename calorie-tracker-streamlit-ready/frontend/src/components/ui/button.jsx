
import React from 'react';
export function Button({children, onClick, className='', variant='solid', size, ...rest}){
  const cls = 'button '+className;
  return <button className={cls} onClick={onClick} {...rest}>{children}</button>
}
export default Button
