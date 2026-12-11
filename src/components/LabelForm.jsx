import React from 'react';
import {
  ArrowLeftRight,
  Eye,
  EyeOff,
  Package,
  Plus,
  RefreshCw,
  Trash2,
  User,
  MapPin,
  FileText,
} from 'lucide-react';
import {
  COUNTRIES,
  CURRENCIES,
  SERVICE_TYPES,
  SHIPMENT_CATEGORIES,
  generateTrackingNumber,
} from '../constants/labelDefaults';
import { computeItemsSummary, formatMoney } from '../utils/pdfExport';

export default function LabelForm({ data, onChange }) {
  const { shipment, sender, receiver, items } = data;
  const showShipmentInfo = data.showShipmentInfo !== false;
  const { totalNos, totalValue } = computeItemsSummary(items);

  const toggleShipmentInfo = () => {
    onChange({
      ...data,
      showShipmentInfo: !showShipmentInfo,
    });
  };

  const updateShipment = (field, value) => {
    onChange({
      ...data,
      shipment: { ...shipment, [field]: value },
    });
  };

  const updateParty = (partyKey, field, value) => {
    onChange({
      ...data,
      [partyKey]: { ...data[partyKey], [field]: value },
    });
  };

  const updateItem = (index, field, value) => {
    const nextItems = items.map((item, idx) =>
      idx === index ? { ...item, [field]: value } : item
    );
    onChange({ ...data, items: nextItems });
  };

  const addItem = () => {
    const newItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      productName: '',
      nos: '1',
      price: '0.00',
      hsn: '',
      description: '',
    };
    onChange({ ...data, items: [...items, newItem] });
  };

  const removeItem = (index) => {
    if (items.length <= 1) return;
    onChange({
      ...data,
      items: items.filter((_, idx) => idx !== index),
    });
  };

  const swapSenderReceiver = () => {
    onChange({
      ...data,
      sender: { ...receiver },
      receiver: { ...sender },
    });
  };

  return (
    <div className="form-stack">
      {/* Shipment Info Card */}
      <section className={`card ${!showShipmentInfo ? 'card-collapsed' : ''}`}>
        <div
          className="card-header"
          style={!showShipmentInfo ? { marginBottom: 0, paddingBottom: 0, borderBottom: 'none' } : undefined}
        >
          <div className="card-title">
            <FileText size={16} />
            <span>Shipment &amp; Waybill Info</span>
            {!showShipmentInfo && (
              <span className="pill-muted">Hidden · Not used on label</span>
            )}
          </div>
          <button
            type="button"
            className="btn-ghost-sm"
            onClick={toggleShipmentInfo}
            title={
              showShipmentInfo
                ? 'Hide Shipment & Waybill Info from form and label'
                : 'Show and include Shipment & Waybill Info on label'
            }
          >
            {showShipmentInfo ? <EyeOff size={13} /> : <Eye size={13} />}
            <span>{showShipmentInfo ? 'Hide / Not Use' : 'Show & Use'}</span>
          </button>
        </div>

        {showShipmentInfo && (
          <>
            <div className="grid-2">
          <div className="field">
            <label htmlFor="trackingNumber">Tracking / AWB Number</label>
            <div className="input-with-btn">
              <input
                id="trackingNumber"
                type="text"
                value={shipment.trackingNumber}
                onChange={(e) => updateShipment('trackingNumber', e.target.value)}
                placeholder="GS-IN-48291037"
              />
              <button
                type="button"
                className="icon-btn"
                title="Generate new tracking number"
                onClick={() =>
                  updateShipment('trackingNumber', generateTrackingNumber(sender.country))
                }
              >
                <RefreshCw size={14} />
              </button>
            </div>
          </div>

          <div className="field">
            <label htmlFor="serviceType">Service Type</label>
            <select
              id="serviceType"
              value={shipment.serviceType}
              onChange={(e) => updateShipment('serviceType', e.target.value)}
            >
              {SERVICE_TYPES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid-4" style={{ marginTop: '10px' }}>
          <div className="field">
            <label htmlFor="currency">Currency</label>
            <select
              id="currency"
              value={shipment.currency}
              onChange={(e) => updateShipment('currency', e.target.value)}
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="weightKg">Weight (kg)</label>
            <input
              id="weightKg"
              type="number"
              step="0.01"
              min="0"
              value={shipment.weightKg}
              onChange={(e) => updateShipment('weightKg', e.target.value)}
              placeholder="1.50"
            />
          </div>

          <div className="field">
            <label htmlFor="shipDate">Ship Date</label>
            <input
              id="shipDate"
              type="date"
              value={shipment.shipDate}
              onChange={(e) => updateShipment('shipDate', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="invoiceNo">Invoice No.</label>
            <input
              id="invoiceNo"
              type="text"
              value={shipment.invoiceNo}
              onChange={(e) => updateShipment('invoiceNo', e.target.value)}
              placeholder="INV-2026-01"
            />
          </div>
        </div>

            <div className="grid-2" style={{ marginTop: '10px' }}>
              <div className="field">
                <label htmlFor="category">Customs Category</label>
                <select
                  id="category"
                  value={shipment.category}
                  onChange={(e) => updateShipment('category', e.target.value)}
                >
                  {SHIPMENT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="notes">Handling / Remarks</label>
                <input
                  id="notes"
                  type="text"
                  value={shipment.notes}
                  onChange={(e) => updateShipment('notes', e.target.value)}
                  placeholder="Fragile / Keep Dry / Etc."
                />
              </div>
            </div>
          </>
        )}
      </section>

      {/* Sender & Receiver Cards */}
      <div className="parties-wrapper">
        {/* Sender */}
        <section className="card">
          <div className="card-header">
            <div className="card-title">
              <User size={16} />
              <span>Sender Details</span>
            </div>
            <button
              type="button"
              className="btn-ghost-sm"
              onClick={swapSenderReceiver}
              title="Swap Sender and Receiver"
            >
              <ArrowLeftRight size={13} />
              <span>Swap</span>
            </button>
          </div>

          <div className="grid-2">
            <div className="field">
              <label htmlFor="senderName">Name / Company</label>
              <input
                id="senderName"
                type="text"
                value={sender.name}
                onChange={(e) => updateParty('sender', 'name', e.target.value)}
                placeholder="Full Name or Company"
              />
            </div>

            <div className="field">
              <label htmlFor="senderPhone">Phone Number</label>
              <input
                id="senderPhone"
                type="tel"
                value={sender.phone}
                onChange={(e) => updateParty('sender', 'phone', e.target.value)}
                placeholder="+91 98201 44510"
              />
            </div>
          </div>

          <div className="grid-country-addr" style={{ marginTop: '10px' }}>
            <div className="field">
              <label htmlFor="senderCountry">Country</label>
              <select
                id="senderCountry"
                value={sender.country}
                onChange={(e) => updateParty('sender', 'country', e.target.value)}
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} ({c.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="senderAddress">Address</label>
              <textarea
                id="senderAddress"
                rows={2}
                value={sender.address}
                onChange={(e) => updateParty('sender', 'address', e.target.value)}
                placeholder="Street, City, State, Postal Code"
              />
            </div>
          </div>
        </section>

        {/* Receiver */}
        <section className="card">
          <div className="card-header">
            <div className="card-title">
              <MapPin size={16} />
              <span>Receiver Details</span>
            </div>
            <span className="pill-badge">Destination</span>
          </div>

          <div className="grid-2">
            <div className="field">
              <label htmlFor="receiverName">Name / Company</label>
              <input
                id="receiverName"
                type="text"
                value={receiver.name}
                onChange={(e) => updateParty('receiver', 'name', e.target.value)}
                placeholder="Recipient Name"
              />
            </div>

            <div className="field">
              <label htmlFor="receiverPhone">Phone Number</label>
              <input
                id="receiverPhone"
                type="tel"
                value={receiver.phone}
                onChange={(e) => updateParty('receiver', 'phone', e.target.value)}
                placeholder="+1 (415) 890-3321"
              />
            </div>
          </div>

          <div className="grid-country-addr" style={{ marginTop: '10px' }}>
            <div className="field">
              <label htmlFor="receiverCountry">Country</label>
              <select
                id="receiverCountry"
                value={receiver.country}
                onChange={(e) => updateParty('receiver', 'country', e.target.value)}
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} ({c.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="receiverAddress">Address</label>
              <textarea
                id="receiverAddress"
                rows={2}
                value={receiver.address}
                onChange={(e) => updateParty('receiver', 'address', e.target.value)}
                placeholder="Street, Apt/Suite, City, Postal Code"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Product / Customs Items Card */}
      <section className="card">
        <div className="card-header">
          <div className="card-title">
            <Package size={16} />
            <span>Product &amp; Customs Description</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {!showShipmentInfo && (
              <select
                aria-label="Currency"
                className="compact-select"
                value={shipment.currency}
                onChange={(e) => updateShipment('currency', e.target.value)}
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            )}
            <button type="button" className="btn-add" onClick={addItem}>
              <Plus size={14} />
              <span>Add Item</span>
            </button>
          </div>
        </div>

        <div className="items-list">
          {items.map((item, idx) => {
            const rowTotal = (Number(item.nos) || 0) * (Number(item.price) || 0);
            return (
              <div key={item.id || idx} className="item-row-card">
                <div className="item-row-top">
                  <span className="item-index">Item #{idx + 1}</span>
                  <div className="item-row-actions">
                    <span className="item-subtotal">
                      Subtotal: {formatMoney(rowTotal, shipment.currency)}
                    </span>
                    <button
                      type="button"
                      className="btn-remove"
                      onClick={() => removeItem(idx)}
                      disabled={items.length <= 1}
                      title={items.length <= 1 ? 'At least one item is required' : 'Remove item'}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="grid-item-main">
                  <div className="field">
                    <label>Product Name</label>
                    <input
                      type="text"
                      value={item.productName}
                      onChange={(e) => updateItem(idx, 'productName', e.target.value)}
                      placeholder="e.g. Cotton Tunic"
                    />
                  </div>
                  <div className="field">
                    <label>HSN Code</label>
                    <input
                      type="text"
                      value={item.hsn}
                      onChange={(e) => updateItem(idx, 'hsn', e.target.value)}
                      placeholder="6206.30"
                    />
                  </div>
                  <div className="field">
                    <label>Nos (Qty)</label>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={item.nos}
                      onChange={(e) => updateItem(idx, 'nos', e.target.value)}
                      placeholder="1"
                    />
                  </div>
                  <div className="field">
                    <label>Price ({shipment.currency})</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.price}
                      onChange={(e) => updateItem(idx, 'price', e.target.value)}
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="field" style={{ marginTop: '8px' }}>
                  <label>Description</label>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateItem(idx, 'description', e.target.value)}
                    placeholder="Material, usage, or customs details (e.g. 100% Organic Cotton Apparel)"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="items-summary-bar">
          <span>
            Total Quantity: <strong>{totalNos} Nos</strong>
          </span>
          <span>
            Total Declared Value: <strong>{formatMoney(totalValue, shipment.currency)}</strong>
          </span>
        </div>
      </section>
    </div>
  );
}
