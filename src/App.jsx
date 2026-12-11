import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  Eye,
  EyeOff,
  Globe,
  Printer,
  RotateCcw,
  Sparkles,
  Check,
  FileCheck2,
} from 'lucide-react';
import {
  DEFAULT_LABEL_DATA,
  EMPTY_LABEL_DATA,
  PAPER_SIZES,
  TEMPLATES,
  generateTrackingNumber,
  getTodayISO,
} from './constants/labelDefaults';
import { exportLabelToPdf } from './utils/pdfExport';
import LabelForm from './components/LabelForm';
import LabelPreview from './components/LabelPreview';

const STORAGE_KEY = 'globalship_label_draft_v1';

export default function App() {
  const [labelData, setLabelData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.sender && parsed.receiver && Array.isArray(parsed.items)) {
          return parsed;
        }
      }
    } catch {
      // ignore localStorage errors
    }
    return DEFAULT_LABEL_DATA;
  });

  const [templateId, setTemplateId] = useState('classic');
  const [paperSizeId, setPaperSizeId] = useState('4x6');
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState('');
  const exportRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(labelData));
    } catch {
      // ignore localStorage errors
    }
  }, [labelData]);

  const handleExportPdf = async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportStatus('');
    try {
      const useShipmentInfo = labelData.showShipmentInfo !== false;
      const fallbackName =
        labelData.receiver?.name ||
        `${labelData.sender?.country || 'ORG'}-to-${labelData.receiver?.country || 'DST'}`;
      await exportLabelToPdf({
        element: exportRef.current,
        paperSizeId,
        trackingNumber: labelData.shipment.trackingNumber,
        fileLabel: useShipmentInfo ? labelData.shipment.trackingNumber : fallbackName,
      });
      setExportStatus('PDF downloaded');
      setTimeout(() => setExportStatus(''), 3000);
    } catch (err) {
      console.error(err);
      setExportStatus('Export failed — try Print to PDF');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleLoadSample = () => {
    setLabelData({
      ...DEFAULT_LABEL_DATA,
      shipment: {
        ...DEFAULT_LABEL_DATA.shipment,
        shipDate: getTodayISO(),
      },
    });
  };

  const handleReset = () => {
    setLabelData({
      ...EMPTY_LABEL_DATA,
      shipment: {
        ...EMPTY_LABEL_DATA.shipment,
        trackingNumber: generateTrackingNumber('IN'),
        shipDate: getTodayISO(),
      },
    });
  };

  return (
    <div className="app-shell">
      {/* Top Navbar */}
      <header className="topbar no-print">
        <div className="brand">
          <div className="brand-icon">
            <Globe size={20} />
          </div>
          <div>
            <h1>GlobalShip</h1>
            <p>International Shipping &amp; Customs Label Generator</p>
          </div>
        </div>

        <div className="topbar-actions">
          <button type="button" className="btn-secondary" onClick={handleLoadSample}>
            <Sparkles size={15} />
            <span>Sample Data</span>
          </button>
          <button type="button" className="btn-secondary" onClick={handleReset}>
            <RotateCcw size={15} />
            <span>Clear</span>
          </button>
          <button type="button" className="btn-secondary" onClick={handlePrint}>
            <Printer size={15} />
            <span>Print</span>
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={handleExportPdf}
            disabled={isExporting}
          >
            {exportStatus === 'PDF downloaded' ? (
              <FileCheck2 size={16} />
            ) : (
              <Download size={16} />
            )}
            <span>{isExporting ? 'Generating PDF...' : 'Export PDF'}</span>
          </button>
        </div>
      </header>

      {exportStatus && (
        <div className="toast-banner no-print" role="status">
          {exportStatus}
        </div>
      )}

      {/* Main Two-Column Studio */}
      <main className="studio-layout">
        {/* Left: Form Editor */}
        <div className="editor-pane no-print">
          <LabelForm data={labelData} onChange={setLabelData} />
        </div>

        {/* Right: Template Switcher + Live Preview */}
        <aside className="preview-pane">
          <div className="preview-controls no-print">
            {/* 3 Template Cards */}
            <div className="control-block">
              <div className="control-label">Choose Label Template (3 Styles)</div>
              <div className="template-grid">
                {TEMPLATES.map((tpl) => {
                  const active = templateId === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      className={`template-card ${active ? 'active' : ''}`}
                      onClick={() => setTemplateId(tpl.id)}
                    >
                      <div className="template-card-top">
                        <span className="template-name">{tpl.name}</span>
                        {active && (
                          <span className="template-check">
                            <Check size={12} />
                          </span>
                        )}
                      </div>
                      <span className="template-badge">{tpl.badge}</span>
                      <span className="template-desc">{tpl.description}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Paper Size Switcher */}
            <div className="control-block paper-row">
              <div className="control-label" style={{ marginBottom: 0 }}>
                Paper / Export Size:
              </div>
              <div className="paper-pills">
                {Object.values(PAPER_SIZES).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`paper-pill ${paperSizeId === p.id ? 'active' : ''}`}
                    onClick={() => setPaperSizeId(p.id)}
                    title={p.subtitle}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Label Header Visibility Toggle */}
            <div className="control-block paper-row">
              <div className="control-label" style={{ marginBottom: 0 }}>
                Header Title Banner:
              </div>
              <button
                type="button"
                className="btn-ghost-sm"
                onClick={() =>
                  setLabelData((prev) => ({
                    ...prev,
                    showLabelHeader: prev.showLabelHeader === false ? true : false,
                  }))
                }
                title="Show or hide the top label title banner (e.g. Commercial & Shipping Dispatch / International Shipping Label)"
              >
                {labelData.showLabelHeader !== false ? <EyeOff size={13} /> : <Eye size={13} />}
                <span>
                  {labelData.showLabelHeader !== false ? 'Hide Header' : 'Show Header'}
                </span>
              </button>
            </div>
          </div>

          <LabelPreview
            data={labelData}
            templateId={templateId}
            paperSizeId={paperSizeId}
            exportRef={exportRef}
          />
        </aside>
      </main>
    </div>
  );
}
