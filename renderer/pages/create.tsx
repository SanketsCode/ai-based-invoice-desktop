import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout/Layout';
import { useApp } from '../context/AppContext';
import { 
  Plus, 
  Trash2, 
  Save, 
  UserCircle2, 
  Package, 
  Calculator,
  ArrowLeft,
  Palette
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { InvoiceItem } from '../types';

const CreateInvoice = () => {
  const { addInvoice, state } = useApp();
  const router = useRouter();

  const [customer, setCustomer] = useState({ name: '', contact: '' });
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: Math.random().toString(36).substr(2, 9), description: '', quantity: 1, rate: 0, amount: 0 }
  ]);
  const [selectedTemplate, setSelectedTemplate] = useState<'classic' | 'modern' | 'minimal'>(state.defaultTemplate || 'classic');
  const [taxRate, setTaxRate] = useState(18); // Default 18% GST

  const addItem = () => {
    setItems([...items, { id: Math.random().toString(36).substr(2, 9), description: '', quantity: 1, rate: 0, amount: 0 }]);
  };

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setItems(items.map(item => {
      if (item.id === id) {
        let finalValue = value;
        if (field === 'quantity') finalValue = Math.max(1, value);
        if (field === 'rate') finalValue = Math.max(0, value);

        const newItem = { ...item, [field]: finalValue };
        if (field === 'quantity' || field === 'rate') {
          newItem.amount = newItem.quantity * newItem.rate;
        }
        return newItem;
      }
      return item;
    }));
  };

  const subtotal = items.reduce((acc, item) => acc + item.amount, 0);
  const taxAmount = (subtotal * taxRate) / 100;
  const total = subtotal + taxAmount;

  const handleSave = () => {
    if (!customer.name) {
      alert('Please enter customer name');
      return;
    }
    
    const newInvoice = {
      id: Math.random().toString(36).substr(2, 9),
      invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
      date: new Date().toISOString(),
      customerName: customer.name,
      customerContact: customer.contact,
      items,
      subtotal,
      taxRate,
      taxAmount,
      total,
      templateId: selectedTemplate
    };

    addInvoice(newInvoice);
    router.push('/home');
  };

  return (
    <Layout title="Create New Invoice">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>
        
        {/* Main Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Customer Details */}
          <section className="premium-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <UserCircle2 size={24} style={{ color: 'hsl(var(--accent))' }} />
              <h3 style={{ fontSize: '1.1rem' }}>Customer Information</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>Guest Name</label>
                <input 
                  className="input-field" 
                  placeholder="Full Name"
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 600 }}>Phone / Contact</label>
                <input 
                  className="input-field" 
                  placeholder="+91 XXXXX XXXXX"
                  value={customer.contact}
                  onChange={(e) => setCustomer({ ...customer, contact: e.target.value })}
                />
              </div>
            </div>
          </section>

          {/* Items List */}
          <section className="premium-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Package size={24} style={{ color: 'hsl(var(--accent))' }} />
                <h3 style={{ fontSize: '1.1rem' }}>Items & Services</h3>
              </div>
              <button onClick={addItem} className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                <Plus size={16} /> Add Item
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 120px 120px 40px', gap: '1rem', padding: '0 0.5rem', opacity: 0.6, fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
                <div>Description</div>
                <div>Qty</div>
                <div>Rate (₹)</div>
                <div>Amount (₹)</div>
                <div></div>
              </div>

              <AnimatePresence initial={false}>
                {items.map((item, index) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    style={{ 
                      display: 'grid', 
                      gridTemplateColumns: '1fr 80px 120px 120px 40px', 
                      gap: '1rem',
                      alignItems: 'center'
                    }}
                  >
                    <input 
                      className="input-field" 
                      placeholder="Service or Product name"
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                    />
                    <input 
                      type="number" 
                      min="1"
                      className="input-field" 
                      value={item.quantity}
                      onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
                    />
                    <input 
                      type="number" 
                      min="0"
                      className="input-field" 
                      value={item.rate}
                      onChange={(e) => updateItem(item.id, 'rate', parseFloat(e.target.value) || 0)}
                    />
                    <div style={{ padding: '0.75rem', fontWeight: 600, color: 'hsl(var(--text-primary))' }}>
                      {item.amount.toLocaleString()}
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="btn" 
                      style={{ padding: '0.5rem', backgroundColor: 'transparent', color: '#ff4d4d' }}
                      disabled={items.length === 1}
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>

          {/* Template Selection */}
          <section className="premium-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <Palette size={24} style={{ color: 'hsl(var(--accent))' }} />
              <h3 style={{ fontSize: '1.1rem' }}>Invoice Design</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
              {[
                { id: 'classic', name: 'Classic', desc: 'Professional & Trusted' },
                { id: 'modern', name: 'Modern', desc: 'Bold & Contemporary' },
                { id: 'minimal', name: 'Minimal', desc: 'Clean & Simple' }
              ].map((t) => (
                <div 
                  key={t.id}
                  onClick={() => setSelectedTemplate(t.id as any)}
                  style={{
                    padding: '1.25rem',
                    borderRadius: 'var(--radius)',
                    border: `2px solid ${selectedTemplate === t.id ? 'hsl(var(--accent))' : 'hsl(var(--border))'}`,
                    backgroundColor: selectedTemplate === t.id ? 'hsl(var(--accent-muted))' : 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem'
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.925rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-secondary))' }}>{t.desc}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Summary Area */}
        <div style={{ position: 'sticky', top: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="premium-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <Calculator size={24} style={{ color: 'hsl(var(--accent))' }} />
              <h3 style={{ fontSize: '1.1rem' }}>Summary</h3>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.925rem' }}>
                <span style={{ color: 'hsl(var(--text-secondary))' }}>Subtotal</span>
                <span style={{ fontWeight: 600 }}>₹{subtotal.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.925rem' }}>
                <span style={{ color: 'hsl(var(--text-secondary))' }}>GST Rate (%)</span>
                <input 
                  type="number" 
                  min="0"
                  className="input-field" 
                  style={{ width: '60px', padding: '0.25rem 0.5rem', textAlign: 'right' }} 
                  value={taxRate}
                  onChange={(e) => setTaxRate(Math.max(0, parseInt(e.target.value) || 0))}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.925rem' }}>
                <span style={{ color: 'hsl(var(--text-secondary))' }}>Tax Amount</span>
                <span style={{ fontWeight: 600 }}>₹{taxAmount.toLocaleString()}</span>
              </div>
              <div style={{ height: '1px', backgroundColor: 'hsl(var(--border))', margin: '0.5rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 700 }}>
                <span>Total</span>
                <span style={{ color: 'hsl(var(--accent))' }}>₹{total.toLocaleString()}</span>
              </div>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button 
                onClick={handleSave}
                className="btn btn-primary" 
                style={{ width: '100%', padding: '1rem' }}
              >
                <Save size={20} /> Generate Invoice
              </button>
              <button 
                onClick={() => router.back()}
                className="btn btn-secondary" 
                style={{ width: '100%', padding: '1rem' }}
              >
                <ArrowLeft size={20} /> Cancel
              </button>
            </div>
          </div>
        </div>

      </div>
    </Layout>
  );
};

export default CreateInvoice;
