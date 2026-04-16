import React from 'react';
import Layout from '../components/Layout/Layout';
import { useApp } from '../context/AppContext';
import { 
  CircleDollarSign, 
  Receipt, 
  Wallet, 
  ArrowUpRight, 
  Clock,
  ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  const { state } = useApp();

  const stats = [
    { 
      label: 'Total Invoices', 
      value: state.invoices.length, 
      icon: Receipt, 
      color: '250 85% 65%',
      trend: '+12%' 
    },
    { 
      label: 'Gross Revenue', 
      value: `₹${state.invoices.reduce((acc, inv) => acc + inv.total, 0).toLocaleString()}`, 
      icon: CircleDollarSign, 
      color: '142 70% 45%',
      trend: '+8%' 
    },
    { 
      label: 'Tax Collected', 
      value: `₹${state.invoices.reduce((acc, inv) => acc + inv.taxAmount, 0).toLocaleString()}`, 
      icon: Wallet, 
      color: '32 95% 60%',
      trend: '+5%' 
    },
  ];

  const recentInvoices = state.invoices.slice(0, 5);

  return (
    <Layout title="Dashboard">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="premium-card"
            style={{ position: 'relative', overflow: 'hidden' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
              <div style={{ 
                padding: '0.75rem', 
                borderRadius: '12px', 
                backgroundColor: `hsl(${stat.color} / 0.1)`, 
                color: `hsl(${stat.color})` 
              }}>
                <stat.icon size={24} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#10b981', fontSize: '0.875rem', fontWeight: 600 }}>
                {stat.trend} <ArrowUpRight size={16} />
              </div>
            </div>
            <div>
              <p style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>{stat.label}</p>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 700 }}>{stat.value}</h3>
            </div>
            
            {/* Subtle background shape */}
            <div style={{ 
              position: 'absolute', 
              right: '-10px', 
              bottom: '-10px', 
              opacity: 0.05, 
              transform: 'rotate(-15deg)' 
            }}>
              <stat.icon size={100} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="premium-card" style={{ padding: '0' }}>
        <div style={{ padding: '1.5rem 2rem', borderBottom: '1px solid hsl(var(--border))', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Clock size={20} style={{ color: 'hsl(var(--text-muted))' }} />
            <h3 style={{ fontSize: '1.1rem' }}>Recent Invoices</h3>
          </div>
          <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>View All</button>
        </div>
        
        <div style={{ width: '100%', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: 'hsl(var(--bg-secondary))' }}>
                <th style={tableHeaderStyle}>Invoice #</th>
                <th style={tableHeaderStyle}>Customer</th>
                <th style={tableHeaderStyle}>Date</th>
                <th style={tableHeaderStyle}>Amount</th>
                <th style={tableHeaderStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {recentInvoices.length > 0 ? recentInvoices.map((inv) => (
                <tr key={inv.id} style={{ borderBottom: '1px solid hsl(var(--border))' }}>
                  <td style={tableCellStyle}><span style={{ fontWeight: 600 }}>{inv.invoiceNumber}</span></td>
                  <td style={tableCellStyle}>{inv.customerName}</td>
                  <td style={tableCellStyle}>{new Date(inv.date).toLocaleDateString()}</td>
                  <td style={tableCellStyle}><span style={{ color: 'hsl(var(--accent))', fontWeight: 600 }}>₹{inv.total.toLocaleString()}</span></td>
                  <td style={tableCellStyle}>
                    <button className="btn" style={{ padding: '0.25rem', backgroundColor: 'transparent' }}>
                      <ExternalLink size={18} style={{ color: 'hsl(var(--text-muted))' }} />
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} style={{ padding: '4rem', textAlign: 'center', color: 'hsl(var(--text-muted))' }}>
                    No invoices generated yet. Create your first one!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

const tableHeaderStyle: React.CSSProperties = {
  padding: '1rem 2rem',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  fontWeight: 700,
  letterSpacing: '0.05em',
  color: 'hsl(var(--text-muted))',
};

const tableCellStyle: React.CSSProperties = {
  padding: '1.25rem 2rem',
  fontSize: '0.925rem',
};

export default Home;
