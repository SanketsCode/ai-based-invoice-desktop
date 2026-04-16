import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout/Layout';
import { useApp } from '../context/AppContext';
import { 
  Settings as SettingsIcon, 
  Store, 
  Palette, 
  ShieldCheck,
  Save,
  Upload,
  RotateCcw,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Settings = () => {
  const { state, setShopInfo, setAccentColor, setDefaultTemplate, logout } = useApp();
  const [activeTab, setActiveTab] = useState<'profile' | 'appearance' | 'security'>('profile');
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    contact: '',
    gst: '',
    logo: undefined as string | undefined
  });

  const accentColors = [
    { name: 'Indigo', value: '250 85% 65%' },
    { name: 'Rose', value: '350 85% 65%' },
    { name: 'Emerald', value: '160 85% 45%' },
    { name: 'Amber', value: '35 95% 55%' },
    { name: 'Slate', value: '220 20% 45%' },
    { name: 'Violet', value: '270 85% 65%' },
  ];

  useEffect(() => {
    if (state.shopInfo) {
      setFormData({
        name: state.shopInfo.name,
        address: state.shopInfo.address,
        contact: state.shopInfo.contact,
        gst: state.shopInfo.gst,
        logo: state.shopInfo.logo
      });
    }
  }, [state.shopInfo]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, logo: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setShopInfo(formData);
    alert('Settings saved successfully!');
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
      logout();
      window.location.reload();
    }
  };

  return (
    <Layout title="Settings">
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '3rem', alignItems: 'start' }}>
        
        {/* Settings Navigation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <SettingsTab 
            icon={Store} 
            label="Store Profile" 
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')} 
          />
          <SettingsTab 
            icon={Palette} 
            label="Appearance" 
            active={activeTab === 'appearance'} 
            onClick={() => setActiveTab('appearance')} 
          />
          <SettingsTab 
            icon={ShieldCheck} 
            label="Data & Security" 
            active={activeTab === 'security'} 
            onClick={() => setActiveTab('security')} 
          />
        </div>

        {/* Settings Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <AnimatePresence mode="wait">
            {activeTab === 'profile' && (
              <motion.form 
                key="profile"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="premium-card"
                onSubmit={handleSave}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                  <Store size={24} style={{ color: 'hsl(var(--accent))' }} />
                  <h3 style={{ fontSize: '1.25rem' }}>Store Profile</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', marginBottom: '1rem' }}>
                    <div 
                      onClick={() => document.getElementById('logo-upload')?.click()}
                      style={{ 
                        width: '100px', 
                        height: '100px', 
                        borderRadius: '20px', 
                        backgroundColor: 'hsl(var(--bg-secondary))',
                        border: '2px dashed hsl(var(--border))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        overflow: 'hidden',
                        position: 'relative'
                      }}
                    >
                      {formData.logo ? (
                        <img src={formData.logo} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                      ) : (
                        <Upload size={24} style={{ color: 'hsl(var(--text-muted))' }} />
                      )}
                      <input id="logo-upload" type="file" hidden accept="image/*" onChange={handleLogoUpload} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>Business Logo</h4>
                      <p style={{ fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>Resolution: 256x256 or higher recommended.</p>
                      <button type="button" onClick={() => document.getElementById('logo-upload')?.click()} className="btn" style={{ padding: '0.5rem 0', color: 'hsl(var(--accent))', backgroundColor: 'transparent', fontSize: '0.875rem' }}>Change Logo</button>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>Business Name</label>
                      <input 
                        className="input-field" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>Contact Number</label>
                      <input 
                        className="input-field" 
                        value={formData.contact}
                        onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>GST Number</label>
                    <input 
                      className="input-field" 
                      value={formData.gst}
                      onChange={(e) => setFormData({ ...formData, gst: e.target.value })}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>Store Address</label>
                    <textarea 
                      className="input-field" 
                      style={{ minHeight: '100px', resize: 'vertical' }}
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>

                  <div style={{ marginTop: '1rem', paddingTop: '2rem', borderTop: '1px solid hsl(var(--border))', display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" className="btn btn-primary">
                      <Save size={20} /> Save Changes
                    </button>
                  </div>
                </div>
              </motion.form>
            )}

            {activeTab === 'appearance' && (
              <motion.div 
                key="appearance"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="premium-card"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                  <Palette size={24} style={{ color: 'hsl(var(--accent))' }} />
                  <h3 style={{ fontSize: '1.25rem' }}>Appearance Settings</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>Accent Tone</h4>
                    <p style={{ fontSize: '0.875rem', color: 'hsl(var(--text-secondary))', marginBottom: '1.5rem' }}>
                      Choose the primary color for buttons, highlights, and active elements.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '1rem' }}>
                      {accentColors.map((color) => (
                        <div 
                          key={color.value}
                          onClick={() => setAccentColor(color.value)}
                          style={{
                            padding: '1rem',
                            borderRadius: 'var(--radius)',
                            border: `2px solid ${state.accentColor === color.value ? 'hsl(var(--accent))' : 'hsl(var(--border))'}`,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            transition: 'all 0.2s ease',
                            backgroundColor: state.accentColor === color.value ? 'hsl(var(--accent-muted))' : 'transparent',
                          }}
                        >
                          <div style={{ 
                            width: '24px', 
                            height: '24px', 
                            borderRadius: '6px', 
                            backgroundColor: `hsl(${color.value})` 
                          }} />
                          <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{color.name}</span>
                          {state.accentColor === color.value && <Check size={16} style={{ marginLeft: 'auto', color: 'hsl(var(--accent))' }} />}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ height: '1px', backgroundColor: 'hsl(var(--border))', margin: '0.5rem 0' }} />

                  <div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>Default Invoice Design</h4>
                    <p style={{ fontSize: '0.875rem', color: 'hsl(var(--text-secondary))', marginBottom: '1.5rem' }}>
                      Set the default design template for all newly created invoices.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                      {[
                        { id: 'classic', name: 'Classic', desc: 'Professional layout' },
                        { id: 'modern', name: 'Modern', desc: 'Bold & vibrant' },
                        { id: 'minimal', name: 'Minimal', desc: 'Clean & light' }
                      ].map((t) => (
                        <div 
                          key={t.id}
                          onClick={() => setDefaultTemplate(t.id as any)}
                          style={{
                            padding: '1rem',
                            borderRadius: 'var(--radius)',
                            border: `2px solid ${state.defaultTemplate === t.id ? 'hsl(var(--accent))' : 'hsl(var(--border))'}`,
                            cursor: 'pointer',
                            backgroundColor: state.defaultTemplate === t.id ? 'hsl(var(--accent-muted))' : 'transparent',
                            transition: 'all 0.2s ease',
                          }}
                        >
                          <div style={{ fontWeight: 700, fontSize: '0.925rem' }}>{t.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-secondary))', marginTop: '0.25rem' }}>{t.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div 
                key="security"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="premium-card"
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                  <ShieldCheck size={24} style={{ color: 'hsl(var(--accent))' }} />
                  <h3 style={{ fontSize: '1.25rem' }}>Data & Security</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid #fee2e2', backgroundColor: '#fef2f2' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#991b1b', marginBottom: '0.5rem' }}>Danger Zone</h4>
                    <p style={{ fontSize: '0.875rem', color: '#b91c1c', marginBottom: '1.5rem' }}>
                      Clearing app data will permanently remove all store settings and invoices saved on this device.
                    </p>
                    <button 
                      onClick={handleResetData}
                      className="btn" 
                      style={{ 
                        backgroundColor: '#ef4444', 
                        color: 'white',
                        padding: '0.75rem 1.5rem'
                      }}
                    >
                      <RotateCcw size={18} /> Clear All Local Data
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </Layout>
  );
};

const SettingsTab = ({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) => (
  <div 
    onClick={onClick}
    style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '0.75rem', 
      padding: '0.75rem 1rem', 
      borderRadius: '10px', 
      cursor: 'pointer',
      backgroundColor: active ? 'hsl(var(--accent-muted))' : 'transparent',
      color: active ? 'hsl(var(--accent))' : 'hsl(var(--text-secondary))',
      fontWeight: active ? 600 : 500,
      transition: 'all 0.2s ease'
    }}
  >
    <Icon size={20} />
    <span>{label}</span>
  </div>
);

export default Settings;
