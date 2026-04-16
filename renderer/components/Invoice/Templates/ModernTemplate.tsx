import React from 'react';
import { Invoice, ShopInfo } from '../../../types';

interface Props {
  invoice: Invoice;
  shopInfo: ShopInfo;
}

const ModernTemplate: React.FC<Props> = ({ invoice, shopInfo }) => {
  return (
    <div style={{
      width: '210mm',
      minHeight: '297mm',
      padding: '20mm',
      backgroundColor: 'white',
      color: '#111827',
      fontFamily: "'Inter', sans-serif",
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Top Banner */}
      <div style={{ 
        backgroundColor: '#111827', 
        color: 'white', 
        margin: '-20mm -20mm 2rem -20mm', 
        padding: '20mm',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, margin: 0, letterSpacing: '-0.05em' }}>INVOICE</h1>
          <p style={{ margin: '0.5rem 0 0 0', opacity: 0.8, fontWeight: 500 }}>#{invoice.invoiceNumber}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          {shopInfo.logo && (
            <img src={shopInfo.logo} alt="Logo" style={{ height: '50px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
          )}
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0.5rem 0 0 0' }}>{shopInfo.name}</h2>
        </div>
      </div>

      {/* Details Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginBottom: '3rem' }}>
        <div>
          <h3 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#6b7280', letterSpacing: '0.1em', marginBottom: '0.75rem', fontWeight: 800 }}>Billed To</h3>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '1.125rem' }}>{invoice.customerName}</p>
          <p style={{ margin: '0.25rem 0 0 0', color: '#4b5563' }}>{invoice.customerContact}</p>
        </div>
        <div>
          <h3 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#6b7280', letterSpacing: '0.1em', marginBottom: '0.75rem', fontWeight: 800 }}>Store Details</h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#4b5563', whiteSpace: 'pre-line' }}>{shopInfo.address}</p>
          {shopInfo.gst && <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.875rem', fontWeight: 600 }}>GSTIN: {shopInfo.gst}</p>}
        </div>
      </div>

      {/* Table */}
      <div style={{ flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #111827' }}>
              <th style={thStyle}>Description</th>
              <th style={{ ...thStyle, textAlign: 'center' }}>Qty</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Price</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={tdStyle}>
                  <div style={{ fontWeight: 600 }}>{item.description}</div>
                </td>
                <td style={{ ...tdStyle, textAlign: 'center' }}>{item.quantity}</td>
                <td style={{ ...tdStyle, textAlign: 'right' }}>₹{item.rate.toLocaleString()}</td>
                <td style={{ ...tdStyle, textAlign: 'right', fontWeight: 700 }}>₹{item.amount.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary Area */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem', padding: '2rem', backgroundColor: '#f9fafb', borderRadius: '12px' }}>
        <div style={{ width: '250px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={summaryRowStyle}>
            <span style={{ color: '#6b7280' }}>Subtotal</span>
            <span style={{ fontWeight: 600 }}>₹{invoice.subtotal.toLocaleString()}</span>
          </div>
          <div style={summaryRowStyle}>
            <span style={{ color: '#6b7280' }}>Tax ({invoice.taxRate}%)</span>
            <span style={{ fontWeight: 600 }}>₹{invoice.taxAmount.toLocaleString()}</span>
          </div>
          <div style={{ height: '1px', backgroundColor: '#e5e7eb' }} />
          <div style={{ ...summaryRowStyle, fontSize: '1.5rem', fontWeight: 900 }}>
            <span>Total</span>
            <span>₹{invoice.total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '3rem', fontSize: '0.75rem', color: '#9ca3af', textAlign: 'center' }}>
        <p>Invoice Date: {new Date(invoice.date).toLocaleDateString()} | Thank you for your business!</p>
      </div>
    </div>
  );
};

const thStyle: React.CSSProperties = {
  padding: '12px 0',
  fontSize: '0.875rem',
  fontWeight: 800,
  textTransform: 'uppercase',
};

const tdStyle: React.CSSProperties = {
  padding: '20px 0',
  fontSize: '0.875rem'
};

const summaryRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '1rem'
};

export default ModernTemplate;
