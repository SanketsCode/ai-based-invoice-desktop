import React from 'react';
import { Invoice, ShopInfo } from '../../../types';

interface Props {
  invoice: Invoice;
  shopInfo: ShopInfo;
}

const MinimalTemplate: React.FC<Props> = ({ invoice, shopInfo }) => {
  return (
    <div style={{
      width: '210mm',
      minHeight: '297mm',
      padding: '30mm 20mm',
      backgroundColor: 'white',
      color: '#374151',
      fontFamily: "'Inter', sans-serif",
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Centered Logo & Shop Name */}
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        {shopInfo.logo && (
          <img src={shopInfo.logo} alt="Logo" style={{ height: '40px', marginBottom: '1.5rem', objectFit: 'contain' }} />
        )}
        <h1 style={{ fontSize: '1.5rem', fontWeight: 600, margin: 0, color: '#111827' }}>{shopInfo.name}</h1>
        <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.5rem' }}>{shopInfo.address.replace(/\n/g, ' • ')}</p>
      </div>

      {/* Invoice Details */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4rem', fontSize: '0.875rem' }}>
        <div>
          <h3 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#9ca3af', marginBottom: '1rem', letterSpacing: '0.05em' }}>Invoice For</h3>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '1.125rem', color: '#111827' }}>{invoice.customerName}</p>
          <p style={{ margin: '0.25rem 0 0 0' }}>{invoice.customerContact}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#9ca3af', marginBottom: '0.25rem', letterSpacing: '0.05em' }}>Invoice No.</h3>
            <p style={{ margin: 0, fontWeight: 600 }}>#{invoice.invoiceNumber}</p>
          </div>
          <div>
            <h3 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#9ca3af', marginBottom: '0.25rem', letterSpacing: '0.05em' }}>Date</h3>
            <p style={{ margin: 0, fontWeight: 600 }}>{new Date(invoice.date).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      {/* Ultra-Minimal Table */}
      <div style={{ flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
              <th style={thStyle}>Items</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Qty</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Price</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid #f9fafb' }}>
                <td style={tdStyle}>{item.description}</td>
                <td style={{ ...tdStyle, textAlign: 'right' }}>{item.quantity}</td>
                <td style={{ ...tdStyle, textAlign: 'right' }}>{item.rate.toLocaleString()}</td>
                <td style={{ ...tdStyle, textAlign: 'right', fontWeight: 600, color: '#111827' }}>{item.amount.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Total Section */}
      <div style={{ borderTop: '2px solid #111827', marginTop: '2rem', paddingTop: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '250px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={summaryRowStyle}>
              <span>Subtotal</span>
              <span>{invoice.subtotal.toLocaleString()}</span>
            </div>
            <div style={summaryRowStyle}>
              <span>Tax ({invoice.taxRate}%)</span>
              <span>{invoice.taxAmount.toLocaleString()}</span>
            </div>
            <div style={{ ...summaryRowStyle, fontSize: '1.25rem', fontWeight: 700, color: '#111827', marginTop: '0.5rem' }}>
              <span>Total</span>
              <span>₹{invoice.total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '4rem', textAlign: 'center', fontSize: '0.75rem', color: '#d1d5db' }}>
        <p>Thank you for your business. For any inquiries, please contact {shopInfo.contact}.</p>
      </div>
    </div>
  );
};

const thStyle: React.CSSProperties = {
  padding: '16px 0',
  fontSize: '0.75rem',
  fontWeight: 500,
  color: '#9ca3af',
  textTransform: 'uppercase'
};

const tdStyle: React.CSSProperties = {
  padding: '24px 0',
  fontSize: '0.875rem'
};

const summaryRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '0.875rem'
};

export default MinimalTemplate;
