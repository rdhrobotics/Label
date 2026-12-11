export { COUNTRIES } from './countries';

export const CURRENCIES = [
  { code: 'USD', symbol: '$', label: 'USD ($)' },
  { code: 'INR', symbol: '₹', label: 'INR (₹)' },
  { code: 'EUR', symbol: '€', label: 'EUR (€)' },
  { code: 'GBP', symbol: '£', label: 'GBP (£)' },
  { code: 'AED', symbol: 'AED ', label: 'AED' },
  { code: 'CAD', symbol: 'C$', label: 'CAD (C$)' },
  { code: 'AUD', symbol: 'A$', label: 'AUD (A$)' },
  { code: 'SGD', symbol: 'S$', label: 'SGD (S$)' },
];

export const SERVICE_TYPES = [
  'INTERNATIONAL EXPRESS',
  'AIR PARCEL PRIORITY',
  'STANDARD INTERNATIONAL',
  'COMMERCIAL COURIER',
  'REGISTERED AIR MAIL',
];

export const SHIPMENT_CATEGORIES = [
  'Sale of Goods',
  'Commercial Sample',
  'Gift',
  'Documents',
  'Returned Goods',
];

export const PAPER_SIZES = {
  '4x6': {
    id: '4x6',
    label: '4 × 6 in',
    subtitle: 'Thermal Label (101.6 × 152.4 mm)',
    widthMm: 101.6,
    heightMm: 152.4,
    widthPx: 480,
    heightPx: 720,
  },
  a5: {
    id: 'a5',
    label: 'A5',
    subtitle: 'Parcel Sheet (148 × 210 mm)',
    widthMm: 148,
    heightMm: 210,
    widthPx: 559,
    heightPx: 794,
  },
  a4: {
    id: 'a4',
    label: 'A4',
    subtitle: 'Full Document (210 × 297 mm)',
    widthMm: 210,
    heightMm: 297,
    widthPx: 620,
    heightPx: 877,
  },
};

export const TEMPLATES = [
  {
    id: 'classic',
    name: 'Classic Waybill',
    badge: 'CN23 / Thermal',
    description: 'High-contrast monochrome air waybill with bold route grid and customs table.',
  },
  {
    id: 'express',
    name: 'Express Courier',
    badge: 'Modern Pro',
    description: 'Structured navy & amber courier layout with sender/receiver cards and QR verify.',
  },
  {
    id: 'minimal',
    name: 'Minimalist Commercial',
    badge: 'Clean Boutique',
    description: 'Editorial hairline grid with refined typography and itemized HSN summary.',
  },
];

export function generateTrackingNumber(originCode = 'IN') {
  const code = (originCode && originCode !== 'OTHER' ? originCode : 'GL').toUpperCase();
  const digits = Math.floor(10000000 + Math.random() * 90000000);
  return `GS-${code}-${digits}`;
}

export function getTodayISO() {
  return new Date().toISOString().slice(0, 10);
}

export const DEFAULT_LABEL_DATA = {
  showShipmentInfo: true,
  showLabelHeader: true,
  shipment: {
    trackingNumber: 'GS-IN-48291037',
    serviceType: 'INTERNATIONAL EXPRESS',
    category: 'Sale of Goods',
    currency: 'USD',
    shipDate: getTodayISO(),
    weightKg: '1.85',
    invoiceNo: 'INV-2026-089',
    notes: 'Handle with care. Keep dry.',
  },
  sender: {
    name: 'Aarav Exports Pvt. Ltd.',
    phone: '+91 98201 44510',
    country: 'IN',
    address: '402, Trade Center, Andheri East\nMumbai, Maharashtra 400069',
  },
  receiver: {
    name: 'Elena Vance / Northstar Studio',
    phone: '+1 (415) 890-3321',
    country: 'US',
    address: '742 Harrison Street, Suite 300\nSan Francisco, CA 94107',
  },
  items: [
    {
      id: 'item-1',
      productName: 'Handloom Cotton Tunic',
      nos: '4',
      price: '28.50',
      hsn: '6206.30',
      description: '100% Organic Woven Cotton Apparel',
    },
    {
      id: 'item-2',
      productName: 'Brass Desk Organizer',
      nos: '2',
      price: '19.00',
      hsn: '8304.00',
      description: 'Handcrafted Solid Brass Stationery Tray',
    },
  ],
};

export const EMPTY_LABEL_DATA = {
  showShipmentInfo: true,
  showLabelHeader: true,
  shipment: {
    trackingNumber: generateTrackingNumber('IN'),
    serviceType: 'INTERNATIONAL EXPRESS',
    category: 'Sale of Goods',
    currency: 'USD',
    shipDate: getTodayISO(),
    weightKg: '1.00',
    invoiceNo: '',
    notes: '',
  },
  sender: {
    name: '',
    phone: '',
    country: 'IN',
    address: '',
  },
  receiver: {
    name: '',
    phone: '',
    country: 'US',
    address: '',
  },
  items: [
    {
      id: 'item-init',
      productName: '',
      nos: '1',
      price: '0.00',
      hsn: '',
      description: '',
    },
  ],
};
