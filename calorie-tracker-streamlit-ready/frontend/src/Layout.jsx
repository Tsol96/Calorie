
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LanguageProvider, useLanguage } from "./components/LanguageContext";
import LanguageSwitcher from "./components/LanguageSwitcher";
import { Home, User, BarChart3, Shield } from "lucide-react";
import { User as UserEntity } from "./entities/User";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "./components/ui/sidebar";

const AppLayout = ({ children }) => {
  const location = useLocation();
  const { t, locale } = useLanguage();
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await UserEntity.me();
      setUser(currentUser);
    } catch (error) {
      // User not logged in
    }
  };

  const isAdmin = user?.role === 'admin';

  const navigationItems = [
    { title: t('sidebar.dashboard'), url: '/', icon: Home },
    { title: t('sidebar.reports'), url: '/reports', icon: BarChart3 },
    { title: t('sidebar.profile'), url: '/profile', icon: User },
  ];

  const adminItems = [
    { title: t('sidebar.adminPanel'), url: '/admin', icon: Shield },
  ];

  return (
    <SidebarProvider>
      <div className="layout" dir={locale === 'en' ? 'ltr' : 'rtl'}>
        <Sidebar className="sidebar">
          <SidebarHeader className="mb-6">
            <div style={{display:'flex',alignItems:'center',gap:12}}>
              <div style={{width:48,height:48,background:'#6366f1',borderRadius:12}}></div>
              <h2 style={{fontWeight:800}}>کالری شمار</h2>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className={`mb-2 h-12 relative`}>
                    <Link to={item.url} style={{display:'flex',alignItems:'center',gap:12,padding:'8px 12px'}}>
                      <item.icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              {isAdmin && adminItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className={`mb-2 h-12 relative`}>
                    <Link to={item.url} style={{display:'flex',alignItems:'center',gap:12,padding:'8px 12px'}}>
                      <item.icon className="w-5 h-5" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="mt-auto p-4">
            <LanguageSwitcher />
          </SidebarFooter>
        </Sidebar>
        <main className="main">
          <div>{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
}

export default function Layout({ children }) {
  return (
    <LanguageProvider>
      <AppLayout>{children}</AppLayout>
    </LanguageProvider>
  );
}
