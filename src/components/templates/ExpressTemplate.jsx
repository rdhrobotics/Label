import React from 'react';
import { BarcodeCanvas, QrCanvas } from '../BarcodeCanvas';
import { computeItemsSummary, formatMoney, getCountryName } from '../../utils/pdfExport';

export default function ExpressTemplate({ data, paperSize }) {
  const { shipment, sender, receiver, items } = data;
  const showShipmentInfo = data.showShipmentInfo !== false;
  const showLabelHeader = data.showLabelHeader !== false;
  const { totalNos, totalValue } = computeItemsSummary(items);
  const compact = paperSize === '4x6';

  const qrPayload = `AWB:${shipment.trackingNumber}|FROM:${sender.country}|TO:${receiver.country}|VAL:${shipment.currency} ${totalValue.toFixed(2)}`;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#ffffff',
        color: '#0f172a',
        fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
        padding: compact ? '14px' : '22px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: compact ? '8px' : '12px',
      }}
    >
      {/* Top Corporate Header */}
      {showLabelHeader && (
        <div
          style={{
            background: '#0f172a',
            color: '#ffffff',
            borderRadius: '8px',
            padding: compact ? '10px 12px' : '12px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {showShipmentInfo && (
                <span
                  style={{
                    background: '#f59e0b',
                    color: '#0f172a',
                    fontWeight: 900,
                    fontSize: compact ? '9px' : '10px',
                    padding: '2px 7px',
                    borderRadius: '4px',
                    letterSpacing: '0.06em',
                  }}
                >
                  PRIORITY
                </span>
              )}
              <span style={{ fontSize: compact ? '13px' : '15px', fontWeight: 800, letterSpacing: '0.03em' }}>
                {showShipmentInfo
                  ? shipment.serviceType || 'INTERNATIONAL EXPRESS'
                  : 'INTERNATIONAL SHIPPING LABEL'}
              </span>
            </div>
            {showShipmentInfo && (
              <div style={{ fontSize: '9.5px', color: '#cbd5e1', marginTop: '3px' }}>
                AWB #{shipment.trackingNumber || '—'} · Date: {shipment.shipDate || '—'}
              </div>
            )}
          </div>

          <div
            style={{
              background: '#1e293b',
              border: '1px solid #334155',
              borderRadius: '6px',
              padding: compact ? '4px 10px' : '6px 14px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '8px', color: '#94a3b8', fontWeight: 700, letterSpacing: '0.08em' }}>
              ROUTE
            </div>
            <div style={{ fontSize: compact ? '15px' : '18px', fontWeight: 900, color: '#fbbf24' }}>
              {sender.country || 'ORG'} ✈ {receiver.country || 'DST'}
            </div>
          </div>
        </div>
      )}

      {/* Barcode & QR Verification Strip */}
      {showShipmentInfo && (
        <div
          style={{
            border: '1px solid #cbd5e1',
            borderRadius: '8px',
            padding: compact ? '6px 10px' : '8px 14px',
            background: '#f8fafc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <BarcodeCanvas
              value={shipment.trackingNumber}
              height={compact ? 36 : 44}
              width={compact ? 1.5 : 1.75}
              fontSize={10}
              lineColor="#0f172a"
            />
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              borderLeft: '1px solid #cbd5e1',
              paddingLeft: '10px',
            }}
          >
            <QrCanvas value={qrPayload} size={compact ? 52 : 62} darkColor="#0f172a" />
          </div>
        </div>
      )}

      {/* Sender & Receiver Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: compact ? '8px' : '12px' }}>
        {/* Sender Card */}
        <div
          style={{
            border: '1px solid #cbd5e1',
            borderTop: '3px solid #64748b',
            borderRadius: '6px',
            padding: compact ? '8px 10px' : '10px 12px',
            background: '#ffffff',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '4px',
            }}
          >
            <span style={{ fontSize: '8.5px', fontWeight: 800, color: '#64748b', letterSpacing: '0.08em' }}>
              SHIP FROM
            </span>
            <span
              style={{
                fontSize: '8.5px',
                fontWeight: 700,
                background: '#f1f5f9',
                color: '#334155',
                padding: '1px 6px',
                borderRadius: '999px',
              }}
            >
              {sender.country}
            </span>
          </div>
          <div style={{ fontSize: compact ? '11.5px' : '13px', fontWeight: 700 }}>
            {sender.name || 'Sender Name'}
          </div>
          <div style={{ fontSize: compact ? '9.5px' : '10.5px', color: '#334155', fontWeight: 600, marginTop: '2px' }}>
            {sender.phone || '—'}
          </div>
          <div
            style={{
              fontSize: compact ? '9px' : '10px',
              color: '#475569',
              lineHeight: 1.35,
              marginTop: '4px',
              whiteSpace: 'pre-line',
            }}
          >
            {sender.address || 'Sender Address'}
          </div>
          <div style={{ fontSize: compact ? '9px' : '10px', fontWeight: 700, color: '#0f172a', marginTop: '3px' }}>
            {getCountryName(sender.country)}
          </div>
        </div>

        {/* Receiver Card */}
        <div
          style={{
            border: '1.5px solid #0f172a',
            borderTop: '3px solid #f59e0b',
            borderRadius: '6px',
            padding: compact ? '8px 10px' : '10px 12px',
            background: '#fffbeb',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '4px',
            }}
          >
            <span style={{ fontSize: '8.5px', fontWeight: 800, color: '#b45309', letterSpacing: '0.08em' }}>
              DELIVER TO
            </span>
            <span
              style={{
                fontSize: '8.5px',
                fontWeight: 800,
                background: '#0f172a',
                color: '#fbbf24',
                padding: '1px 6px',
                borderRadius: '999px',
              }}
            >
              {receiver.country}
            </span>
          </div>
          <div style={{ fontSize: compact ? '12px' : '13.5px', fontWeight: 800, color: '#0f172a' }}>
            {receiver.name || 'Receiver Name'}
          </div>
          <div style={{ fontSize: compact ? '9.5px' : '10.5px', color: '#1e293b', fontWeight: 700, marginTop: '2px' }}>
            {receiver.phone || '—'}
          </div>
          <div
            style={{
              fontSize: compact ? '9px' : '10px',
              color: '#334155',
              lineHeight: 1.35,
              marginTop: '4px',
              whiteSpace: 'pre-line',
            }}
          >
            {receiver.address || 'Receiver Address'}
          </div>
          <div style={{ fontSize: compact ? '9.5px' : '10.5px', fontWeight: 800, color: '#0f172a', marginTop: '3px' }}>
            {getCountryName(receiver.country)}
          </div>
        </div>
      </div>

      {/* Shipment Details Pill Row */}
      {showShipmentInfo && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '6px',
            fontSize: compact ? '8.5px' : '9.5px',
          }}
        >
          {[
            { k: 'WEIGHT', v: `${shipment.weightKg || '0.00'} kg` },
            { k: 'CATEGORY', v: shipment.category || 'Goods' },
            { k: 'INVOICE', v: shipment.invoiceNo || '—' },
            { k: 'CURRENCY', v: shipment.currency },
          ].map((meta) => (
            <div
              key={meta.k}
              style={{
                background: '#f1f5f9',
                borderRadius: '5px',
                padding: '4px 8px',
              }}
            >
              <div style={{ fontSize: '7.5px', fontWeight: 700, color: '#64748b' }}>{meta.k}</div>
              <div style={{ fontWeight: 700, color: '#0f172a', marginTop: '1px' }}>{meta.v}</div>
            </div>
          ))}
        </div>
      )}

      {/* Customs & Line Items Table */}
      <div
        style={{
          flex: 1,
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: compact ? '9px' : '10px',
          }}
        >
          <thead>
            <tr style={{ background: '#0f172a', color: '#ffffff' }}>
              <th style={{ textAlign: 'left', padding: '5px 8px', fontWeight: 700 }}>ITEM &amp; DESCRIPTION</th>
              <th style={{ textAlign: 'left', padding: '5px 6px', fontWeight: 700, width: '64px' }}>HSN</th>
              <th style={{ textAlign: 'center', padding: '5px 6px', fontWeight: 700, width: '34px' }}>NOS</th>
              <th style={{ textAlign: 'right', padding: '5px 6px', fontWeight: 700, width: '60px' }}>PRICE</th>
              <th style={{ textAlign: 'right', padding: '5px 8px', fontWeight: 700, width: '66px' }}>AMOUNT</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => {
              const qty = Number(item.nos) || 0;
              const price = Number(item.price) || 0;
              return (
                <tr
                  key={item.id || idx}
                  style={{
                    borderBottom: '1px solid #e2e8f0',
                    background: idx % 2 === 1 ? '#f8fafc' : '#ffffff',
                  }}
                >
                  <td style={{ padding: compact ? '4px 8px' : '6px 8px', verticalAlign: 'top' }}>
                    <div style={{ fontWeight: 700, color: '#0f172a' }}>{item.productName || 'Untitled Item'}</div>
                    {item.description && (
                      <div style={{ fontSize: compact ? '8px' : '9px', color: '#64748b', marginTop: '1px' }}>
                        {item.description}
                      </div>
                    )}
                  </td>
                  <td style={{ padding: '5px 6px', fontFamily: 'monospace', color: '#334155', verticalAlign: 'top' }}>
                    {item.hsn || '—'}
                  </td>
                  <td style={{ padding: '5px 6px', textAlign: 'center', fontWeight: 700, verticalAlign: 'top' }}>
                    {qty}
                  </td>
                  <td style={{ padding: '5px 6px', textAlign: 'right', verticalAlign: 'top' }}>
                    {formatMoney(price, shipment.currency)}
                  </td>
                  <td style={{ padding: '5px 8px', textAlign: 'right', fontWeight: 700, verticalAlign: 'top' }}>
                    {formatMoney(qty * price, shipment.currency)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Summary Bar */}
        <div
          style={{
            marginTop: 'auto',
            background: '#0f172a',
            color: '#ffffff',
            padding: compact ? '6px 10px' : '8px 12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: compact ? '10px' : '11px',
            fontWeight: 700,
          }}
        >
          <span>TOTAL QTY: {totalNos} NOS</span>
          <span style={{ color: '#fbbf24' }}>
            DECLARED VALUE: {formatMoney(totalValue, shipment.currency)}
          </span>
        </div>
      </div>

      {/* Footer Note */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: compact ? '8px' : '8.5px',
          color: '#64748b',
          borderTop: '1px dashed #cbd5e1',
          paddingTop: '5px',
        }}
      >
        <span>
          {showShipmentInfo && shipment.notes
            ? `Instruction: ${shipment.notes}`
            : 'International Customs & Parcel Copy'}
        </span>
        <span style={{ fontWeight: 700, color: '#0f172a' }}>INTERNATIONAL DISPATCH</span>
      </div>
    </div>
  );
}
