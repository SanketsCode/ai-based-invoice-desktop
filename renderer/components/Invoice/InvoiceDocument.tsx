import React, { forwardRef } from 'react';
import { Invoice, ShopInfo } from '../../types';
import ClassicTemplate from './Templates/ClassicTemplate';
import ModernTemplate from './Templates/ModernTemplate';
import MinimalTemplate from './Templates/MinimalTemplate';

interface Props {
  invoice: Invoice;
  shopInfo: ShopInfo;
}

const InvoiceDocument = forwardRef<HTMLDivElement, Props>(({ invoice, shopInfo }, ref) => {
  const templateId = invoice.templateId || 'classic';

  const renderTemplate = () => {
    switch (templateId) {
      case 'modern':
        return <ModernTemplate invoice={invoice} shopInfo={shopInfo} />;
      case 'minimal':
        return <MinimalTemplate invoice={invoice} shopInfo={shopInfo} />;
      case 'classic':
      default:
        return <ClassicTemplate invoice={invoice} shopInfo={shopInfo} />;
    }
  };

  return (
    <div ref={ref}>
      {renderTemplate()}
    </div>
  );
});

InvoiceDocument.displayName = 'InvoiceDocument';

export default InvoiceDocument;
