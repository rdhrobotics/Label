import React, { useEffect, useRef } from 'react';
import JsBarcode from 'jsbarcode';
import QRCode from 'qrcode';

export function BarcodeCanvas({
  value,
  height = 44,
  width = 1.7,
  displayValue = true,
  fontSize = 11,
  lineColor = '#0f172a',
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const safeVal = (value || 'GS-INTL-0000').trim() || 'GS-INTL-0000';
    try {
      JsBarcode(canvas, safeVal, {
        format: 'CODE128',
        lineColor,
        background: '#ffffff',
        width,
        height,
        displayValue,
        fontSize,
        font: 'monospace',
        textMargin: 3,
        margin: 2,
      });
    } catch {
      // Fallback if unsupported characters are entered
      JsBarcode(canvas, 'GS-INTL-0000', {
        format: 'CODE128',
        lineColor,
        background: '#ffffff',
        width,
        height,
        displayValue,
        fontSize,
        margin: 2,
      });
    }
  }, [value, height, width, displayValue, fontSize, lineColor]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ maxWidth: '100%', height: 'auto', display: 'block' }}
    />
  );
}

export function QrCanvas({
  value,
  size = 64,
  darkColor = '#0f172a',
  lightColor = '#ffffff',
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const safeVal = (value || 'GS-INTL').trim() || 'GS-INTL';
    QRCode.toCanvas(
      canvas,
      safeVal,
      {
        width: size,
        margin: 1,
        color: {
          dark: darkColor,
          light: lightColor,
        },
        errorCorrectionLevel: 'M',
      },
      () => {}
    );
  }, [value, size, darkColor, lightColor]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      className={className}
      style={{ width: `${size}px`, height: `${size}px`, display: 'block' }}
    />
  );
}
