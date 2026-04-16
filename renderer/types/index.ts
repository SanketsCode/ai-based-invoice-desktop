export interface ShopInfo {
  name: string;
  address: string;
  contact: string;
  gst: string;
  logo?: string; // Base64
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  date: string;
  customerName: string;
  customerContact: string;
  items: InvoiceItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  templateId?: 'classic' | 'modern' | 'minimal';
}

export interface AppState {
  shopInfo: ShopInfo | null;
  invoices: Invoice[];
  theme: 'light' | 'dark';
  accentColor?: string;
  defaultTemplate?: 'classic' | 'modern' | 'minimal';
}
