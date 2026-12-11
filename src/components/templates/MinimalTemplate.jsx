import React from 'react';
import { BarcodeCanvas, QrCanvas } from '../BarcodeCanvas';
import { computeItemsSummary, formatMoney, getCountryName } from '../../utils/pdfExport';

export default function MinimalTemplate({ data, paperSize }) {
  const { shipment, sender, receiver, items } = data;
  const showShipmentInfo = data.showShipmentInfo !== false;
  const showLabelHeader = data.showLabelHeader !== false;
  const { totalNos, totalValue } = computeItemsSummary(items);
  const compact = paperSize === '4x6';

  const qrPayload = `${shipment.trackingNumber} | ${sender.country}->${receiver.country} | ${shipment.currency} ${totalValue.toFixed(2)}`;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#ffffff',
        color: '#18181b',
        fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
        padding: compact ? '16px' : '24px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Top Header */}
      <div>
        {showLabelHeader && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              borderBottom: '2px solid #18181b',
              paddingBottom: compact ? '8px' : '12px',
            }}
          >
            <div>
              <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.14em', color: '#71717a' }}>
                COMMERCIAL &amp; SHIPPING DISPATCH
              </div>
              <div style={{ fontSize: compact ? '15px' : '18px', fontWeight: 800, marginTop: '2px', letterSpacing: '-0.01em' }}>
                {showShipmentInfo
                  ? shipment.serviceType || 'INTERNATIONAL EXPRESS'
                  : 'INTERNATIONAL SHIPPING LABEL'}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: compact ? '16px' : '20px', fontWeight: 800, fontFamily: 'monospace' }}>
                {sender.country || 'ORG'} / {receiver.country || 'DST'}
              </div>
              {showShipmentInfo && (
                <div style={{ fontSize: '9px', color: '#52525b', fontFamily: 'monospace', marginTop: '2px' }}>
                  {shipment.shipDate || '—'} · {shipment.weightKg || '0.00'} KG
                </div>
              )}
            </div>
          </div>
        )}

        {/* Metadata Strip */}
        {showShipmentInfo && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '6px 0',
              borderBottom: '1px solid #e4e4e7',
              fontSize: compact ? '8.5px' : '9.5px',
              fontFamily: 'monospace',
              color: '#52525b',
            }}
          >
            <span>AWB: {shipment.trackingNumber || '—'}</span>
            <span>INV: {shipment.invoiceNo || '—'}</span>
            <span>TYPE: {shipment.category || 'Goods'}</span>
          </div>
        )}

        {/* Sender & Receiver Directory */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: compact ? '12px' : '20px',
            padding: compact ? '10px 0' : '14px 0',
            borderBottom: '1px solid #18181b',
          }}
        >
          <div>
            <div style={{ fontSize: '8.5px', fontWeight: 700, letterSpacing: '0.12em', color: '#71717a', marginBottom: '4px' }}>
              CONSIGNOR (FROM)
            </div>
            <div style={{ fontSize: compact ? '11.5px' : '13px', fontWeight: 700 }}>
              {sender.name || 'Sender Name'}
            </div>
            <div style={{ fontSize: compact ? '9.5px' : '10.5px', color: '#3f3f46', marginTop: '2px' }}>
              {sender.phone || '—'}
            </div>
            <div
              style={{
                fontSize: compact ? '9px' : '10px',
                color: '#52525b',
                lineHeight: 1.4,
                marginTop: '4px',
                whiteSpace: 'pre-line',
              }}
            >
              {sender.address || 'Sender Address'}
            </div>
            <div style={{ fontSize: compact ? '9px' : '10px', fontWeight: 700, marginTop: '4px' }}>
              {getCountryName(sender.country)}
            </div>
          </div>

          <div style={{ borderLeft: '1px solid #e4e4e7', paddingLeft: compact ? '12px' : '18px' }}>
            <div style={{ fontSize: '8.5px', fontWeight: 700, letterSpacing: '0.12em', color: '#18181b', marginBottom: '4px' }}>
              CONSIGNEE (TO)
            </div>
            <div style={{ fontSize: compact ? '12px' : '13.5px', fontWeight: 800 }}>
              {receiver.name || 'Receiver Name'}
            </div>
            <div style={{ fontSize: compact ? '9.5px' : '10.5px', fontWeight: 600, color: '#27272a', marginTop: '2px' }}>
              {receiver.phone || '—'}
            </div>
            <div
              style={{
                fontSize: compact ? '9px' : '10px',
                color: '#3f3f46',
                lineHeight: 1.4,
                marginTop: '4px',
                whiteSpace: 'pre-line',
              }}
            >
              {receiver.address || 'Receiver Address'}
            </div>
            <div style={{ fontSize: compact ? '9.5px' : '10.5px', fontWeight: 800, marginTop: '4px' }}>
              {getCountryName(receiver.country)}
            </div>
          </div>
        </div>
      </div>

      {/* Itemized Customs / Packing Schedule */}
      <div style={{ flex: 1, paddingTop: compact ? '8px' : '12px', display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontSize: '8.5px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: '#71717a',
            marginBottom: '6px',
          }}
        >
          PACKING &amp; CUSTOMS SCHEDULE
        </div>

        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: compact ? '9px' : '10px',
          }}
        >
          <thead>
            <tr style={{ borderBottom: '1.5px solid #18181b', color: '#52525b' }}>
              <th style={{ textAlign: 'left', padding: '4px 0', fontWeight: 700 }}>PRODUCT / DESCRIPTION</th>
              <th style={{ textAlign: 'left', padding: '4px 6px', fontWeight: 700, width: '64px' }}>HSN</th>
              <th style={{ textAlign: 'center', padding: '4px 6px', fontWeight: 700, width: '34px' }}>NOS</th>
              <th style={{ textAlign: 'right', padding: '4px 6px', fontWeight: 700, width: '58px' }}>PRICE</th>
              <th style={{ textAlign: 'right', padding: '4px 0', fontWeight: 700, width: '64px' }}>TOTAL</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => {
              const qty = Number(item.nos) || 0;
              const price = Number(item.price) || 0;
              return (
                <tr key={item.id || idx} style={{ borderBottom: '1px solid #e4e4e7' }}>
                  <td style={{ padding: compact ? '5px 4px 5px 0' : '7px 6px 7px 0', verticalAlign: 'top' }}>
                    <div style={{ fontWeight: 700, color: '#18181b' }}>{item.productName || 'Untitled Item'}</div>
                    {item.description && (
                      <div style={{ fontSize: compact ? '8px' : '9px', color: '#71717a', marginTop: '1px' }}>
                        {item.description}
                      </div>
                    )}
                  </td>
                  <td style={{ padding: '5px 6px', fontFamily: 'monospace', color: '#3f3f46', verticalAlign: 'top' }}>
                    {item.hsn || '—'}
                  </td>
                  <td style={{ padding: '5px 6px', textAlign: 'center', fontWeight: 600, verticalAlign: 'top' }}>
                    {qty}
                  </td>
                  <td style={{ padding: '5px 6px', textAlign: 'right', verticalAlign: 'top' }}>
                    {formatMoney(price, shipment.currency)}
                  </td>
                  <td style={{ padding: '5px 0', textAlign: 'right', fontWeight: 700, verticalAlign: 'top' }}>
                    {formatMoney(qty * price, shipment.currency)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Subtotal Row */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '8px 0',
            borderTop: '1.5px solid #18181b',
            marginTop: 'auto',
            fontSize: compact ? '10px' : '11px',
            fontWeight: 800,
          }}
        >
          <span>TOTAL PIECES: {totalNos} NOS</span>
          <span>
            DECLARED VALUE ({shipment.currency}): {formatMoney(totalValue, shipment.currency)}
          </span>
        </div>
      </div>

      {/* Bottom Barcode & QR Verification */}
      {showShipmentInfo && (
        <div
          style={{
            borderTop: '1px solid #e4e4e7',
            paddingTop: compact ? '8px' : '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div style={{ flex: 1 }}>
            <BarcodeCanvas
              value={shipment.trackingNumber}
              height={compact ? 34 : 42}
              width={compact ? 1.5 : 1.75}
              fontSize={10}
              lineColor="#18181b"
            />
            {shipment.notes && (
              <div style={{ fontSize: '8px', color: '#71717a', marginTop: '3px' }}>
                Note: {shipment.notes}
              </div>
            )}
          </div>
          <QrCanvas value={qrPayload} size={compact ? 52 : 60} darkColor="#18181b" />
        </div>
      )}
    </div>
  );
}
