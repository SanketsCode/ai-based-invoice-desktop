import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { useApp } from '../context/AppContext';
import Layout from '../components/Layout/Layout';
import { Store, Upload, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Onboarding = () => {
  const { setShopInfo } = useApp();
  const router = useRouter();
  const [logo, setLogo] = useState<string | undefined>(undefined);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    contact: '',
    gst: '',
  });

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.address && formData.contact) {
      setShopInfo({ ...formData, logo });
      router.push('/home');
    }
  };

  return (
    <Layout>
      <div style={{ 
        height: '100%', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '2rem'
      }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="premium-card"
          style={{ width: '100%', maxWidth: '600px', padding: '3rem' }}
        >
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ 
              width: '64px', 
              height: '64px', 
              borderRadius: '20px', 
              backgroundColor: 'hsl(var(--accent-muted))', 
              color: 'hsl(var(--accent))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto'
            }}>
              <Store size={32} />
            </div>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Setup Your Store</h2>
            <p style={{ color: 'hsl(var(--text-secondary))' }}>Enter your business details to start generating invoices.</p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Business Name *</label>
              <input 
                required
                className="input-field"
                placeholder="e.g. Acme Corporation"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Contact Number *</label>
                <input 
                  required
                  className="input-field"
                  placeholder="+1 (555) 000-0000"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>GST Number</label>
                <input 
                  className="input-field"
                  placeholder="22AAAAA0000A1Z5"
                  value={formData.gst}
                  onChange={(e) => setFormData({ ...formData, gst: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Full Address *</label>
              <textarea 
                required
                className="input-field"
                style={{ minHeight: '100px', resize: 'vertical' }}
                placeholder="123 Business Ave, Suite 100, City, State, ZIP"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600, fontSize: '0.875rem' }}>Business Logo</label>
              <div style={{ 
                border: '2px dashed hsl(var(--border))',
                borderRadius: 'var(--radius)',
                padding: '2rem',
                textAlign: 'center',
                position: 'relative',
                cursor: 'pointer',
                transition: 'border-color 0.2s ease',
                backgroundColor: 'hsl(var(--bg-secondary))'
              }}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => document.getElementById('logo-upload')?.click()}
              >
                {logo ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                    <img src={logo} alt="Logo" style={{ height: '48px', maxWidth: '100px', objectFit: 'contain' }} />
                    <span style={{ fontSize: '0.875rem', color: 'hsl(var(--accent))', fontWeight: 600 }}>Logo Uploaded!</span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <Upload size={24} style={{ color: 'hsl(var(--text-muted))' }} />
                    <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.875rem' }}>Click to upload or drag and drop</p>
                  </div>
                )}
                <input 
                  id="logo-upload"
                  type="file" 
                  hidden 
                  accept="image/*"
                  onChange={handleLogoUpload}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ padding: '1rem', marginTop: '1rem' }}
            >
              Get Started
              <CheckCircle2 size={20} />
            </button>
          </form>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Onboarding;
