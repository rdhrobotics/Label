import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { COUNTRIES, CURRENCIES, PAPER_SIZES } from '../constants/labelDefaults';

export function getCountryName(code) {
  const found = COUNTRIES.find((c) => c.code === code);
  return found ? found.name : code || 'N/A';
}

export function getCurrencySymbol(code) {
  const found = CURRENCIES.find((c) => c.code === code);
  return found ? found.symbol : `${code} `;
}

export function formatMoney(amount, currencyCode) {
  const num = Number(amount);
  const safe = Number.isFinite(num) ? num : 0;
  const symbol = getCurrencySymbol(currencyCode);
  return `${symbol}${safe.toFixed(2)}`;
}

export function computeItemsSummary(items = []) {
  return items.reduce(
    (acc, item) => {
      const qty = Math.max(0, Number(item.nos) || 0);
      const price = Math.max(0, Number(item.price) || 0);
      const lineTotal = qty * price;
      acc.totalNos += qty;
      acc.totalValue += lineTotal;
      return acc;
    },
    { totalNos: 0, totalValue: 0 }
  );
}

/**
 * Exports the rendered shipping label DOM node to an exact-sized PDF file.
 * Uses html2canvas on an unscaled clone (resetting preview scale transforms)
 * so 4x6, A5, and A4 exports match their physical millimeter dimensions cleanly.
 */
export async function exportLabelToPdf({ element, paperSizeId, trackingNumber, fileLabel }) {
  if (!element) {
    throw new Error('Label preview element is not mounted.');
  }

  const paper = PAPER_SIZES[paperSizeId] || PAPER_SIZES['4x6'];

  const canvas = await html2canvas(element, {
    scale: 3,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
    width: paper.widthPx,
    height: paper.heightPx,
    windowWidth: paper.widthPx,
    windowHeight: paper.heightPx,
    onclone: (clonedDoc) => {
      const clonedEl = clonedDoc.querySelector('[data-label-export="true"]');
      if (clonedEl) {
        clonedEl.style.transform = 'none';
        clonedEl.style.margin = '0';
        clonedEl.style.boxShadow = 'none';
      }
    },
  });

  const imgData = canvas.toDataURL('image/png', 1.0);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: [paper.widthMm, paper.heightMm],
    compress: true,
  });

  pdf.addImage(imgData, 'PNG', 0, 0, paper.widthMm, paper.heightMm, undefined, 'FAST');

  const safeTrack = (fileLabel || trackingNumber || 'international-label')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '-');
  pdf.save(`shipping-label-${safeTrack}.pdf`);
}
