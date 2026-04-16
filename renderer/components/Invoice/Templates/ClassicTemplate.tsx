import React from 'react';
import { Invoice, ShopInfo } from '../../../types';

interface Props {
  invoice: Invoice;
  shopInfo: ShopInfo;
}

const ClassicTemplate: React.FC<Props> = ({ invoice, shopInfo }) => {
  return (
    <div style={{
      width: '210mm',
      minHeight: '297mm',
      padding: '20mm',
      backgroundColor: 'white',
      color: '#1a1a1a',
      fontFamily: "'Inter', sans-serif",
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          {shopInfo.logo && (
            <img src={shopInfo.logo} alt="Logo" style={{ height: '60px', marginBottom: '1rem', objectFit: 'contain' }} />
          )}
          <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: 0, color: '#2563eb' }}>{shopInfo.name}</h1>
          <p style={{ margin: '0.5rem 0 0 0', whiteSpace: 'pre-line', fontSize: '0.875rem', color: '#4b5563' }}>
            {shopInfo.address}
          </p>
          <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: '#4b5563' }}>
            Contact: {shopInfo.contact}
          </p>
          {shopInfo.gst && (
            <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', fontWeight: 600 }}>
              GSTIN: {shopInfo.gst}
            </p>
          )}
        </div>
        <div style={{ textAlign: 'right' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, margin: 0, color: '#e5e7eb' }}>INVOICE</h2>
          <p style={{ margin: '0.5rem 0 0 0', fontWeight: 700, fontSize: '1.125rem' }}>#{invoice.invoiceNumber}</p>
          <p style={{ margin: '0.25rem 0 0 0', color: '#6b7280' }}>Date: {new Date(invoice.date).toLocaleDateString()}</p>
        </div>
      </div>

      <div style={{ height: '2px', backgroundColor: '#f3f4f6' }} />

      {/* Bill To */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div>
          <h3 style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#9ca3af', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Bill To:</h3>
          <p style={{ margin: 0, fontWeight: 700, fontSize: '1.125rem' }}>{invoice.customerName}</p>
          <p style={{ margin: '0.25rem 0 0 0', color: '#4b5563' }}>{invoice.customerContact}</p>
        </div>
      </div>

      {/* Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
        <thead>
          <tr style={{ backgroundColor: '#f9fafb', borderBottom: '2px solid #e5e7eb' }}>
            <th style={thStyle}>Description</th>
            <th style={{ ...thStyle, textAlign: 'center' }}>Qty</th>
            <th style={{ ...thStyle, textAlign: 'right' }}>Rate</th>
            <th style={{ ...thStyle, textAlign: 'right' }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #f3f4f6' }}>
              <td style={tdStyle}>{item.description}</td>
              <td style={{ ...tdStyle, textAlign: 'center' }}>{item.quantity}</td>
              <td style={{ ...tdStyle, textAlign: 'right' }}>₹{item.rate.toLocaleString()}</td>
              <td style={{ ...tdStyle, textAlign: 'right', fontWeight: 600 }}>₹{item.amount.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'auto' }}>
        <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={summaryRowStyle}>
            <span style={{ color: '#6b7280' }}>Subtotal:</span>
            <span>₹{invoice.subtotal.toLocaleString()}</span>
          </div>
          <div style={summaryRowStyle}>
            <span style={{ color: '#6b7280' }}>GST ({invoice.taxRate}%):</span>
            <span>₹{invoice.taxAmount.toLocaleString()}</span>
          </div>
          <div style={{ height: '1px', backgroundColor: '#e5e7eb', margin: '0.25rem 0' }} />
          <div style={{ ...summaryRowStyle, fontSize: '1.25rem', fontWeight: 800, color: '#2563eb' }}>
            <span>Total:</span>
            <span>₹{invoice.total.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #f3f4f6', textAlign: 'center', color: '#9ca3af', fontSize: '0.75rem' }}>
        <p>Thank you for your business! This is a computer-generated invoice.</p>
      </div>
    </div>
  );
};

const thStyle: React.CSSProperties = {
  padding: '12px 0',
  fontSize: '0.75rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  color: '#4b5563'
};

const tdStyle: React.CSSProperties = {
  padding: '16px 0',
  fontSize: '0.875rem'
};

const summaryRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '1rem',
  fontWeight: 600
};

export default ClassicTemplate;
