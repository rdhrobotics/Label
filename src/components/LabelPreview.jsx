import React, { useEffect, useRef, useState } from 'react';
import { PAPER_SIZES } from '../constants/labelDefaults';
import ClassicTemplate from './templates/ClassicTemplate';
import ExpressTemplate from './templates/ExpressTemplate';
import MinimalTemplate from './templates/MinimalTemplate';

export default function LabelPreview({ data, templateId, paperSizeId, exportRef }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const paper = PAPER_SIZES[paperSizeId] || PAPER_SIZES['4x6'];

  useEffect(() => {
    const updateScale = () => {
      if (!containerRef.current) return;
      const availableWidth = containerRef.current.clientWidth - 24;
      const nextScale = Math.min(1, Math.max(0.45, availableWidth / paper.widthPx));
      setScale(nextScale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, [paper.widthPx]);

  const renderTemplate = () => {
    switch (templateId) {
      case 'express':
        return <ExpressTemplate data={data} paperSize={paperSizeId} />;
      case 'minimal':
        return <MinimalTemplate data={data} paperSize={paperSizeId} />;
      case 'classic':
      default:
        return <ClassicTemplate data={data} paperSize={paperSizeId} />;
    }
  };

  return (
    <div ref={containerRef} className="preview-stage">
      <div
        className="preview-scaler"
        style={{
          width: `${paper.widthPx * scale}px`,
          height: `${paper.heightPx * scale}px`,
        }}
      >
        <div
          ref={exportRef}
          data-label-export="true"
          className="label-sheet print-area"
          style={{
            width: `${paper.widthPx}px`,
            height: `${paper.heightPx}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
}
