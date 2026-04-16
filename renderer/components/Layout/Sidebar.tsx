import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { 
  LayoutDashboard, 
  FilePlus2, 
  History, 
  Settings, 
  LogOut,
  Moon,
  Sun
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

const Sidebar = () => {
  const { state, toggleTheme, logout } = useApp();
  const router = useRouter();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/home' },
    { id: 'create', label: 'Create Invoice', icon: FilePlus2, href: '/create' },
    { id: 'history', label: 'History', icon: History, href: '/history' },
    { id: 'settings', label: 'Settings', icon: Settings, href: '/settings' },
  ];

  return (
    <aside className="glass" style={{
      width: '280px',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      padding: '2rem 1.5rem',
      gap: '2rem',
      backgroundColor: 'hsl(var(--bg-sidebar))',
      color: 'hsl(var(--text-on-sidebar))',
      borderRight: '1px solid var(--glass-border)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--accent) / 0.5))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          color: 'white'
        }}>
          I
        </div>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'hsl(var(--text-on-sidebar))' }}>InvoicePro</h2>
          <p style={{ fontSize: '0.75rem', opacity: 0.6, color: 'hsl(var(--text-on-sidebar))' }}>Desktop Suite</p>
        </div>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        {menuItems.map((item) => {
          const isActive = router.pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link key={item.id} href={item.href} style={{ textDecoration: 'none' }}>
              <motion.div
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  backgroundColor: isActive ? 'hsl(var(--accent-muted))' : 'transparent',
                  color: isActive ? 'hsl(var(--accent))' : 'hsl(var(--text-on-sidebar))',
                  transition: 'background-color 0.2s ease',
                }}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span style={{ fontWeight: isActive ? 600 : 500 }}>{item.label}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button 
          onClick={toggleTheme}
          className="btn"
          style={{ 
            justifyContent: 'flex-start', 
            backgroundColor: 'hsl(var(--bg-secondary))', 
            color: 'hsl(var(--text-on-sidebar))',
            width: '100%',
            border: '1px solid hsl(var(--border))'
          }}
        >
          {state.theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          <span>{state.theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
        </button>

        <button 
          onClick={logout}
          className="btn"
          style={{ 
            justifyContent: 'flex-start', 
            backgroundColor: 'transparent', 
            color: '#ff4d4d',
            width: '100%'
          }}
        >
          <LogOut size={20} />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
