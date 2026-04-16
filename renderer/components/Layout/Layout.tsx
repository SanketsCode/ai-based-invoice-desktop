import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useApp } from '../../context/AppContext';
import Sidebar from './Sidebar';
import { motion, AnimatePresence } from 'framer-motion';

const Layout: React.FC<{ children: React.ReactNode; title?: string }> = ({ children, title }) => {
  const { state } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (!state.shopInfo && router.pathname !== '/onboarding') {
      router.push('/onboarding');
    }
  }, [state.shopInfo, router]);

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      {state.shopInfo && <Sidebar />}
      
      <main style={{ 
        flex: 1, 
        overflowY: 'auto', 
        backgroundColor: 'hsl(var(--bg-secondary))',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {title && (
          <header style={{ 
            padding: '2rem 3rem 1rem 3rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <h1 style={{ fontSize: '1.75rem', color: 'hsl(var(--text-primary))' }}>{title}</h1>
            <div style={{ color: 'hsl(var(--text-muted))', fontSize: '0.875rem' }}>
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </header>
        )}
        
        <AnimatePresence mode="wait">
          <motion.div
            key={router.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{ padding: title ? '0 3rem 3rem 3rem' : '0', flex: 1 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Layout;
