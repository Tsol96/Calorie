
import React from 'react';
export const SidebarProvider = ({children})=> <div>{children}</div>
export const Sidebar = ({children, className=''})=> <aside className={className} style={{minHeight:'100vh'}}>{children}</aside>
export const SidebarHeader = ({children, className=''})=> <div className={className}>{children}</div>
export const SidebarContent = ({children, className=''})=> <div className={className}>{children}</div>
export const SidebarFooter = ({children, className=''})=> <div className={className}>{children}</div>
export const SidebarMenu = ({children})=> <div>{children}</div>
export const SidebarMenuItem = ({children})=> <div>{children}</div>
export const SidebarMenuButton = ({children, asChild, className=''})=> <div className={className}>{children}</div>
export const SidebarTrigger = ()=> null
export default Sidebar
