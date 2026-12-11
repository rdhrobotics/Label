import React from 'react';
import { BarcodeCanvas, QrCanvas } from '../BarcodeCanvas';
import { computeItemsSummary, formatMoney, getCountryName } from '../../utils/pdfExport';

export default function ClassicTemplate({ data, paperSize }) {
  const { shipment, sender, receiver, items } = data;
  const showShipmentInfo = data.showShipmentInfo !== false;
  const showLabelHeader = data.showLabelHeader !== false;
  const { totalNos, totalValue } = computeItemsSummary(items);
  const compact = paperSize === '4x6';

  const qrPayload = JSON.stringify({
    awb: shipment.trackingNumber,
    from: sender.country,
    to: receiver.country,
    nos: totalNos,
    val: `${shipment.currency} ${totalValue.toFixed(2)}`,
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#ffffff',
        color: '#000000',
        fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
        padding: compact ? '14px' : '20px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Outer Frame */}
      <div
        style={{
          border: '2px solid #000000',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}
      >
        {/* Top Banner */}
        {showLabelHeader && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '2px solid #000000',
              padding: compact ? '8px 10px' : '10px 14px',
              background: '#000000',
              color: '#ffffff',
            }}
          >
            <div>
              <div style={{ fontSize: compact ? '14px' : '17px', fontWeight: 800, letterSpacing: '0.06em' }}>
                {showShipmentInfo
                  ? shipment.serviceType || 'INTERNATIONAL EXPRESS'
                  : 'INTERNATIONAL SHIPPING LABEL'}
              </div>
              <div style={{ fontSize: '9px', letterSpacing: '0.08em', opacity: 0.85, marginTop: '2px' }}>
                {showShipmentInfo
                  ? 'AIR WAYBILL & CUSTOMS DECLARATION (CN23)'
                  : 'SENDER, RECEIVER & ITEMIZED DECLARATION'}
              </div>
            </div>
            <div
              style={{
                textAlign: 'right',
                borderLeft: '1px solid rgba(255,255,255,0.35)',
                paddingLeft: '12px',
              }}
            >
              <div style={{ fontSize: compact ? '18px' : '22px', fontWeight: 900, letterSpacing: '0.05em' }}>
                {sender.country || 'ORG'} → {receiver.country || 'DST'}
              </div>
              {showShipmentInfo && (
                <div style={{ fontSize: '9px', opacity: 0.85 }}>
                  WT: {shipment.weightKg || '0.00'} KG | {shipment.shipDate || '—'}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Barcode + QR Strip */}
        {showShipmentInfo && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '2px solid #000000',
              padding: compact ? '6px 10px' : '8px 14px',
              gap: '10px',
            }}
          >
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <BarcodeCanvas
                value={shipment.trackingNumber}
                height={compact ? 38 : 46}
                width={compact ? 1.55 : 1.8}
                fontSize={11}
                lineColor="#000000"
              />
            </div>
            <div
              style={{
                borderLeft: '1.5px solid #000000',
                paddingLeft: '10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <QrCanvas value={qrPayload} size={compact ? 54 : 64} darkColor="#000000" />
            </div>
          </div>
        )}

        {/* Sender & Receiver Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            borderBottom: '2px solid #000000',
          }}
        >
          {/* Sender */}
          <div
            style={{
              padding: compact ? '8px 10px' : '10px 14px',
              borderRight: '1.5px solid #000000',
            }}
          >
            <div
              style={{
                fontSize: '9px',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                background: '#e5e7eb',
                display: 'inline-block',
                padding: '1px 5px',
                marginBottom: '4px',
              }}
            >
              FROM (SENDER)
            </div>
            <div style={{ fontSize: compact ? '11.5px' : '13px', fontWeight: 700, lineHeight: 1.25 }}>
              {sender.name || 'Sender Name'}
            </div>
            <div style={{ fontSize: compact ? '10px' : '11px', fontWeight: 600, marginTop: '2px' }}>
              Tel: {sender.phone || '—'}
            </div>
            <div
              style={{
                fontSize: compact ? '9.5px' : '10.5px',
                lineHeight: 1.35,
                marginTop: '4px',
                whiteSpace: 'pre-line',
              }}
            >
              {sender.address || 'Sender Address'}
            </div>
            <div style={{ fontSize: compact ? '9.5px' : '10.5px', fontWeight: 700, marginTop: '3px' }}>
              {getCountryName(sender.country)} ({sender.country})
            </div>
          </div>

          {/* Receiver */}
          <div style={{ padding: compact ? '8px 10px' : '10px 14px' }}>
            <div
              style={{
                fontSize: '9px',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                background: '#000000',
                color: '#ffffff',
                display: 'inline-block',
                padding: '1px 6px',
                marginBottom: '4px',
              }}
            >
              TO (RECEIVER)
            </div>
            <div style={{ fontSize: compact ? '12px' : '13.5px', fontWeight: 800, lineHeight: 1.25 }}>
              {receiver.name || 'Receiver Name'}
            </div>
            <div style={{ fontSize: compact ? '10px' : '11px', fontWeight: 700, marginTop: '2px' }}>
              Tel: {receiver.phone || '—'}
            </div>
            <div
              style={{
                fontSize: compact ? '9.5px' : '10.5px',
                lineHeight: 1.35,
                marginTop: '4px',
                whiteSpace: 'pre-line',
              }}
            >
              {receiver.address || 'Receiver Address'}
            </div>
            <div style={{ fontSize: compact ? '10px' : '11px', fontWeight: 800, marginTop: '3px' }}>
              {getCountryName(receiver.country)} ({receiver.country})
            </div>
          </div>
        </div>

        {/* Metadata Strip */}
        {showShipmentInfo && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              borderBottom: '1.5px solid #000000',
              fontSize: compact ? '8.5px' : '9.5px',
              background: '#f9fafb',
            }}
          >
            <div style={{ padding: '4px 8px', borderRight: '1px solid #000000' }}>
              <span style={{ fontWeight: 700 }}>CATEGORY: </span>
              {shipment.category || 'Goods'}
            </div>
            <div style={{ padding: '4px 8px', borderRight: '1px solid #000000' }}>
              <span style={{ fontWeight: 700 }}>INVOICE: </span>
              {shipment.invoiceNo || 'N/A'}
            </div>
            <div style={{ padding: '4px 8px', borderRight: '1px solid #000000' }}>
              <span style={{ fontWeight: 700 }}>CURRENCY: </span>
              {shipment.currency}
            </div>
            <div style={{ padding: '4px 8px' }}>
              <span style={{ fontWeight: 700 }}>ORIGIN: </span>
              {getCountryName(sender.country)}
            </div>
          </div>
        )}

        {/* Customs & Product Description Table */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: compact ? '9px' : '10px',
            }}
          >
            <thead>
              <tr style={{ background: '#e5e7eb', borderBottom: '1.5px solid #000000' }}>
                <th style={{ textAlign: 'left', padding: '5px 8px', fontWeight: 800 }}>
                  PRODUCT &amp; DESCRIPTION
                </th>
                <th style={{ textAlign: 'left', padding: '5px 6px', fontWeight: 800, width: '68px' }}>
                  HSN
                </th>
                <th style={{ textAlign: 'center', padding: '5px 6px', fontWeight: 800, width: '36px' }}>
                  NOS
                </th>
                <th style={{ textAlign: 'right', padding: '5px 6px', fontWeight: 800, width: '62px' }}>
                  PRICE
                </th>
                <th style={{ textAlign: 'right', padding: '5px 8px', fontWeight: 800, width: '68px' }}>
                  TOTAL
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => {
                const qty = Number(item.nos) || 0;
                const price = Number(item.price) || 0;
                const lineTotal = qty * price;
                return (
                  <tr key={item.id || idx} style={{ borderBottom: '1px solid #d1d5db' }}>
                    <td style={{ padding: compact ? '4px 8px' : '6px 8px', verticalAlign: 'top' }}>
                      <div style={{ fontWeight: 700 }}>{item.productName || 'Untitled Item'}</div>
                      {item.description && (
                        <div style={{ fontSize: compact ? '8px' : '9px', color: '#374151', marginTop: '1px' }}>
                          {item.description}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '5px 6px', fontFamily: 'monospace', fontWeight: 600, verticalAlign: 'top' }}>
                      {item.hsn || '—'}
                    </td>
                    <td style={{ padding: '5px 6px', textAlign: 'center', fontWeight: 700, verticalAlign: 'top' }}>
                      {qty}
                    </td>
                    <td style={{ padding: '5px 6px', textAlign: 'right', verticalAlign: 'top' }}>
                      {formatMoney(price, shipment.currency)}
                    </td>
                    <td style={{ padding: '5px 8px', textAlign: 'right', fontWeight: 700, verticalAlign: 'top' }}>
                      {formatMoney(lineTotal, shipment.currency)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Totals & Customs Certification Footer */}
        <div style={{ marginTop: 'auto', borderTop: '2px solid #000000' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: compact ? '6px 10px' : '8px 14px',
              background: '#f3f4f6',
              borderBottom: '1px solid #000000',
              fontSize: compact ? '10px' : '11px',
              fontWeight: 800,
            }}
          >
            <div>TOTAL ITEMS (NOS): {totalNos}</div>
            <div>TOTAL DECLARED VALUE: {formatMoney(totalValue, shipment.currency)}</div>
          </div>

          <div
            style={{
              padding: compact ? '6px 10px' : '8px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '12px',
            }}
          >
            <div style={{ flex: 1, fontSize: compact ? '7.5px' : '8.5px', lineHeight: 1.3, color: '#111827' }}>
              {showShipmentInfo && shipment.notes && (
                <div style={{ fontWeight: 700, marginBottom: '2px' }}>Note: {shipment.notes}</div>
              )}
              I certify that the particulars given in this customs declaration are correct and this
              parcel does not contain any dangerous or prohibited articles.
            </div>
            <div style={{ width: '130px', textAlign: 'center', fontSize: '8px', borderTop: '1px solid #000000', paddingTop: '2px' }}>
              Sender Signature &amp; Date
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
