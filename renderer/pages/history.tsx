import React, { useState, useRef } from 'react';
import Layout from '../components/Layout/Layout';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  Download, 
  Eye, 
  Trash2, 
  Filter,
  FileText,
  Printer
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReactToPrint } from 'react-to-print';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import InvoiceDocument from '../components/Invoice/InvoiceDocument';
import LoadingOverlay from '../components/UI/LoadingOverlay';
import { Invoice } from '../types';

const History = () => {
  const { state } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentInvoice, setCurrentInvoice] = useState<Invoice | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: currentInvoice ? `Invoice_${currentInvoice.invoiceNumber}` : 'Invoice',
  });

  const triggerPrint = (inv: Invoice) => {
    setCurrentInvoice(inv);
    setTimeout(() => {
      handlePrint();
    }, 100);
  };

  const generatePDF = async (inv: Invoice) => {
    setCurrentInvoice(inv);
    setIsGenerating(true);
    
    // Small delay to ensure the hidden component has rendered with the new state
    setTimeout(async () => {
      if (!printRef.current) return;
      
      try {
        const canvas = await html2canvas(printRef.current, {
          scale: 2,
          useCORS: true,
          logging: false,
        });
        
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4',
        });
        
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Invoice_${inv.invoiceNumber}.pdf`);
      } catch (error) {
        console.error('PDF Generation failed', error);
        alert('Failed to generate PDF. Please try again.');
      } finally {
        setIsGenerating(false);
      }
    }, 300);
  };

  const filteredInvoices = state.invoices.filter(inv => 
    inv.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout title="Previous Invoices">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Search and Filter Header */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={20} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--text-muted))' }} />
            <input 
              className="input-field" 
              style={{ paddingLeft: '3rem' }} 
              placeholder="Search by customer name or invoice number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn btn-secondary">
            <Filter size={18} /> Filters
          </button>
        </div>

        <div className="premium-card" style={{ padding: '0' }}>
          <div style={{ width: '100%', overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: 'hsl(var(--bg-secondary))' }}>
                  <th style={tableHeaderStyle}>Invoice #</th>
                  <th style={tableHeaderStyle}>Customer</th>
                  <th style={tableHeaderStyle}>Contact</th>
                  <th style={tableHeaderStyle}>Date</th>
                  <th style={tableHeaderStyle}>Amount</th>
                  <th style={tableHeaderStyle}>Status</th>
                  <th style={tableHeaderStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.length > 0 ? filteredInvoices.map((inv) => (
                  <tr key={inv.id} style={{ borderBottom: '1px solid hsl(var(--border))' }}>
                    <td style={tableCellStyle}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <FileText size={18} style={{ color: 'hsl(var(--accent))' }} />
                        <span style={{ fontWeight: 600 }}>{inv.invoiceNumber}</span>
                      </div>
                    </td>
                    <td style={tableCellStyle}>{inv.customerName}</td>
                    <td style={tableCellStyle}>{inv.customerContact || 'N/A'}</td>
                    <td style={tableCellStyle}>{new Date(inv.date).toLocaleDateString()}</td>
                    <td style={tableCellStyle}><span style={{ fontWeight: 600 }}>₹{inv.total.toLocaleString()}</span></td>
                    <td style={tableCellStyle}>
                      <span style={{ 
                        padding: '0.25rem 0.75rem', 
                        borderRadius: '20px', 
                        fontSize: '0.75rem', 
                        fontWeight: 700,
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        color: '#10b981'
                      }}>Paid</span>
                    </td>
                    <td style={tableCellStyle}>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => triggerPrint(inv)} title="Print" className="btn" style={actionBtnStyle}><Printer size={18} /></button>
                        <button onClick={() => generatePDF(inv)} title="Download PDF" className="btn" style={actionBtnStyle}><Download size={18} /></button>
                        <button title="Delete" className="btn" style={{ ...actionBtnStyle, color: '#ff4d4d' }}><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={7} style={{ padding: '6rem', textAlign: 'center', color: 'hsl(var(--text-muted))' }}>
                      {searchTerm ? 'No invoices match your search.' : 'No invoices found in your history.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Hidden Invoice Template for PDF/Print - Shifted off-screen instead of display:none to allow html2canvas to capture it */}
      <div style={{ 
        position: 'absolute', 
        left: '-9999px', 
        top: 0,
        opacity: 0,
        pointerEvents: 'none'
      }}>
        {currentInvoice && state.shopInfo && (
          <InvoiceDocument 
            ref={printRef} 
            invoice={currentInvoice} 
            shopInfo={state.shopInfo} 
          />
        )}
      </div>

      <AnimatePresence>
        {isGenerating && <LoadingOverlay />}
      </AnimatePresence>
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

const actionBtnStyle: React.CSSProperties = {
  padding: '0.5rem',
  backgroundColor: 'transparent',
  color: 'hsl(var(--text-muted))',
};

export default History;
