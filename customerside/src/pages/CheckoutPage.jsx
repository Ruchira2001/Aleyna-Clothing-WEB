import React, { useState, useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { customerApi } from '../services/api';

/* ─── Figma typography token ─── */
const inter = "'Inter', sans-serif";

/* ─── Stepper tab data (4 visual tabs) ─── */
const STEPS = ['Information', 'Shipping', 'Payment', 'Confirmation'];

/* ─────────────────────────────────────────
   SHARED: Cart Items Breakdown
   Renders item cards, subtotal, shipping, and divider line above Total.
───────────────────────────────────────── */
function CartItemsBreakdown({
  items,
  subtotal,
  updateQuantity,
  removeItem,
  shippingCost,
}) {
  const formatLKR = (n) =>
    `LKR ${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="flex flex-col select-none" style={{ width: '561px' }}>
      {/* Item list */}
      <div className="flex flex-col">
        {items.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <p style={{ fontFamily: inter, fontSize: '14px', color: '#777777', margin: 0 }}>
              Your shopping bag is currently empty.
            </p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.key}>
              {/* itembox: width:561, height:178, gap:16 */}
              <div
                className="flex items-start"
                style={{ width: '561px', height: '178px', gap: '16px' }}
              >
                {/* image card: width:137, height:178 */}
                <div
                  className="shrink-0 bg-[#ebe8e1] overflow-hidden"
                  style={{ width: '137px', height: '178px' }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* item details column: width:408 (561 - 137 - 16 = 408), height:178 */}
                <div
                  className="flex-1 flex flex-col justify-between"
                  style={{ height: '178px', width: '408px' }}
                >
                  {/* Top Section: Title + Close Button + Product Code */}
                  <div>
                    <div className="flex items-start justify-between">
                      <span
                        style={{
                          fontFamily: inter,
                          fontWeight: 400,
                          fontSize: '16px',
                          lineHeight: '100%',
                          letterSpacing: '-0.02em',
                          color: '#000000',
                          height: '19px',
                        }}
                      >
                        {item.name}
                      </span>

                      <button
                        onClick={() => removeItem(item.key)}
                        className="cursor-pointer flex items-center justify-center hover:opacity-60 transition-opacity p-0 border-none bg-transparent"
                        style={{ width: '16px', height: '16px', color: '#777777' }}
                        aria-label="Remove item"
                      >
                        <X style={{ width: '16px', height: '16px' }} strokeWidth={1.5} />
                      </button>
                    </div>

                    {/* Product Code: width:408, height:15, Inter 12px 400, color:#777777 */}
                    <span
                      style={{
                        fontFamily: inter,
                        fontWeight: 400,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '-0.02em',
                        color: '#777777',
                        height: '15px',
                        display: 'block',
                        marginTop: '6px',
                      }}
                    >
                      Product Code: {item.code || 'ANA-10033/T'}
                    </span>
                  </div>

                  {/* Bottom Section: Color above, [Size: M] + [- 1 +] + [Price] on the exact same baseline */}
                  <div>
                    {/* Color: Blank */}
                    <span
                      style={{
                        fontFamily: inter,
                        fontWeight: 400,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '-0.02em',
                        color: '#777777',
                        height: '15px',
                        display: 'block',
                        marginBottom: '8px',
                      }}
                    >
                      Color: {item.color}
                    </span>

                    {/* Bottom line: Size: M on left, quantity & price on right */}
                    <div
                      className="flex items-center justify-between"
                      style={{ height: '15px' }}
                    >
                      {/* Size: M */}
                      <span
                        style={{
                          fontFamily: inter,
                          fontWeight: 400,
                          fontSize: '12px',
                          lineHeight: '100%',
                          letterSpacing: '-0.02em',
                          color: '#777777',
                          height: '15px',
                        }}
                      >
                        Size: {item.size}
                      </span>

                      {/* Quantity controls + Price */}
                      <div className="flex items-center gap-[48px]">
                        {/* - + number box: width:58, height:15, gap:12 */}
                        <div
                          className="flex items-center"
                          style={{ width: '58px', height: '15px', gap: '12px' }}
                        >
                          <button
                            onClick={() => updateQuantity(item.key, -1)}
                            className="cursor-pointer text-black hover:opacity-60 transition-opacity p-0 bg-transparent border-none flex items-center justify-center"
                            style={{ fontFamily: inter, fontSize: '13px', lineHeight: '100%' }}
                            aria-label="Decrease quantity"
                          >
                            —
                          </button>
                          <span
                            style={{
                              fontFamily: inter,
                              fontWeight: 400,
                              fontSize: '12px',
                              lineHeight: '100%',
                              color: '#000000',
                            }}
                          >
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.key, 1)}
                            className="cursor-pointer text-black hover:opacity-60 transition-opacity p-0 bg-transparent border-none flex items-center justify-center"
                            style={{ fontFamily: inter, fontSize: '13px', lineHeight: '100%' }}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        {/* LKR 2,850.00: width:74, height:15, Inter 12px 400, letter-spacing:-2%, color:#000000 */}
                        <span
                          style={{
                            fontFamily: inter,
                            fontWeight: 400,
                            fontSize: '12px',
                            lineHeight: '100%',
                            letterSpacing: '-0.02em',
                            color: '#000000',
                            height: '15px',
                            textAlign: 'right',
                            minWidth: '74px',
                          }}
                        >
                          {formatLKR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* line: width:560, height:0, border: 1px solid #E1E1E1 */}
              <div
                style={{
                  width: '560px',
                  height: '0px',
                  borderTop: '1px solid #E1E1E1',
                  margin: '24px 0',
                }}
              />
            </div>
          )))}
      </div>

      {/* Breakdown: Subtotal & Shipping */}
      <div className="flex flex-col" style={{ marginTop: '8px' }}>
        <div
          className="flex items-center justify-between"
          style={{ width: '561px', height: '19px' }}
        >
          <span
            style={{
              fontFamily: inter,
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-0.02em',
              color: '#777777',
              height: '19px',
            }}
          >
            Subtotal:
          </span>

          <span
            style={{
              fontFamily: inter,
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-0.02em',
              color: '#777777',
              height: '19px',
            }}
          >
            {formatLKR(subtotal)}
          </span>
        </div>

        <div
          className="flex items-center justify-between"
          style={{ width: '561px', height: '19px', marginTop: '12px' }}
        >
          <span
            style={{
              fontFamily: inter,
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-0.02em',
              color: '#777777',
              height: '19px',
            }}
          >
            Shipping:
          </span>

          <span
            style={{
              fontFamily: inter,
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-0.02em',
              color: '#777777',
              height: '19px',
            }}
          >
            {shippingCost === 0 ? 'Calculated at next Step' : formatLKR(shippingCost)}
          </span>
        </div>

        {/* Divider line directly above Total - only if there are items */}
        {items.length > 0 && (
          <div
            style={{
              width: '560px',
              height: '0px',
              borderTop: '1px solid #E1E1E1',
              margin: '20px 0 0 0',
            }}
          />
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   SHARED: Labeled Input Field
───────────────────────────────────────── */
function LabelInput({ placeholder, value, onChange, type = 'text', fullWidth = false, error = false }) {
  function LabelInput({
    placeholder,
    value,
    onChange,
    type = 'text',
    fullWidth = false,
    error = false,
    maxLength,
    inputMode,
  }) {
    return (
      <div
        style={{
          width: fullWidth ? '681px' : '332.5px',
          height: '45px',
          border: error ? '1px solid #E53E3E' : '1px solid #E1E1E1',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          background: '#FFFFFF',
        }}
      >
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
          inputMode={inputMode}
          className="w-full h-full bg-transparent outline-none border-none text-[12px] text-black placeholder:text-[#777777]"
          style={{
            fontFamily: inter,
            fontWeight: 400,
            fontSize: '12px',
            lineHeight: '100%',
            letterSpacing: '0',
            paddingLeft: '16px',
            paddingRight: '16px',
          }}
        />
      </div>
    );
  }

  /* ─────────────────────────────────────────
     SHARED: Buttons
  ───────────────────────────────────────── */
  function BackButton({ onClick, label = 'Back' }) {
    return (
      <button
        onClick={onClick}
        className="cursor-pointer flex items-center justify-center hover:bg-neutral-50 transition-colors"
        style={{
          width: '331px',
          height: '45px',
          gap: '10px',
          paddingTop: '12px',
          paddingRight: '146px',
          paddingBottom: '12px',
          paddingLeft: '146px',
          border: '1px solid #000000',
          background: '#FFFFFF',
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontWeight: 400,
            fontSize: '16px',
            lineHeight: '100%',
            letterSpacing: '-0.02em',
            color: '#000000',
            height: '19px',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
      </button>
    );
  }

  function NextButton({ onClick, label = 'Next' }) {
    return (
      <button
        onClick={onClick}
        className="cursor-pointer flex items-center justify-center hover:bg-neutral-800 transition-colors"
        style={{
          width: '331px',
          height: '45px',
          gap: '10px',
          paddingTop: '12px',
          paddingRight: '147px',
          paddingBottom: '12px',
          paddingLeft: '147px',
          background: '#000000',
          border: '1px solid #000000',
        }}
      >
        <span
          style={{
            fontFamily: inter,
            fontWeight: 400,
            fontSize: '16px',
            lineHeight: '100%',
            letterSpacing: '-0.02em',
            color: '#FFFFFF',
            height: '19px',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
      </button>
    );
  }

  /* ─────────────────────────────────────────
     STEPPER TABS HEADER
  ───────────────────────────────────────── */
  function StepperTabs({ currentTab, completedTabs, onTabClick }) {
    const underlineWidths = [98, 70, 70, 108];

    return (
      <div
        className="flex items-center gap-[48px] select-none"
        style={{ height: '40px', alignItems: 'flex-start' }}
      >
        {STEPS.map((stepName, idx) => {
          const isActive = idx === currentTab;
          const isCompleted = completedTabs.includes(idx);
          return (
            <div
              key={stepName}
              onClick={() => onTabClick(idx)}
              className="flex flex-col items-start cursor-pointer"
            >
              <div className="flex items-center gap-[6px]">
                <span
                  style={{
                    fontFamily: inter,
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '0',
                    color: isActive ? '#000000' : '#777777',
                    height: '19px',
                  }}
                >
                  {stepName}
                </span>
                {isCompleted && (
                  <Check className="w-3.5 h-3.5 text-black" />
                )}
              </div>

              {/* Active section underline: 16px gap below text */}
              {isActive && (
                <div
                  style={{
                    width: `${underlineWidths[idx]}px`,
                    height: '0px',
                    borderTop: '1px solid #000000',
                    marginTop: '16px',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    );
  }

  /* ═══════════════════════════════════════════
     STEP 0 — INFORMATION FORM
  ───────────────────────────────────────── */
  function StepInformation({ form, setForm, errors = {} }) {
    const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

    return (
      <div className="flex flex-col select-none" style={{ width: '681px' }}>
        {/* Contact * Section */}
        <div className="flex flex-col" style={{ gap: '16px' }}>
          <span
            style={{
              fontFamily: inter,
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '0',
              color: '#000000',
              height: '19px',
              display: 'block',
            }}
          >
            Contact *
          </span>

          {/* First Name + Last Name row */}
          <div className="flex items-center gap-[16px]">
            <LabelInput placeholder="First Name" value={form.firstName} onChange={set('firstName')} error={errors.firstName} />
            <LabelInput placeholder="Last Name" value={form.lastName} onChange={set('lastName')} error={errors.lastName} />
          </div>

          {/* E-mail + Phone row */}
          <div className="flex items-center gap-[16px]">
            <LabelInput placeholder="E-mail" value={form.email} onChange={set('email')} type="email" error={errors.email} />
            <LabelInput placeholder="Phone" value={form.phone} onChange={set('phone')} type="tel" error={errors.phone} />
          </div>
        </div>

        {/* Horizontal divider line: width 681px */}
        <div
          style={{
            width: '681px',
            height: '0px',
            borderTop: '1px solid #E1E1E1',
            margin: '32px 0',
          }}
        />

        {/* Shopping adress * Section */}
        <div className="flex flex-col" style={{ gap: '16px' }}>
          <span
            style={{
              fontFamily: inter,
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '0',
              color: '#000000',
              height: '19px',
              display: 'block',
            }}
          >
            Shopping adress *
          </span>

          {/* Country + City row */}
          <div className="flex items-center gap-[16px]">
            <LabelInput placeholder="Country" value={form.country} onChange={set('country')} error={errors.country} />
            <LabelInput placeholder="City" value={form.city} onChange={set('city')} error={errors.city} />
          </div>

          {/* Street address + Postal Code row */}
          <div className="flex items-center gap-[16px]">
            <LabelInput placeholder="Street adress" value={form.street} onChange={set('street')} error={errors.street} />
            <LabelInput placeholder="Postal Code" value={form.postalCode} onChange={set('postalCode')} error={errors.postalCode} />
          </div>
        </div>
      </div>
    );
  }

  /* ═══════════════════════════════════════════
     STEP 1 — SHIPPING FORM
     Number of days displayed in the exact horizontal center of the lines
  ───────────────────────────────────────── */
  function StepShipping({ shipping, setShipping }) {
    const options = [
      { id: 'standard', label: 'Standard Shipping', duration: '3-5 Days', price: 'Free', cost: 0 },
      { id: 'fast', label: 'Fast Shipping', duration: '1-2 Days', price: 'LKR 500.00', cost: 500 },
    ];

    return (
      <div className="flex flex-col select-none" style={{ width: '681px' }}>
        <span
          style={{
            fontFamily: inter,
            fontWeight: 400,
            fontSize: '16px',
            lineHeight: '100%',
            letterSpacing: '0',
            color: '#000000',
            height: '19px',
            display: 'block',
            marginBottom: '28px',
          }}
        >
          Shipping Method
        </span>

        <div className="flex flex-col">
          {options.map((opt) => {
            const isSelected = shipping === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => setShipping(opt.id)}
                className="relative flex items-center cursor-pointer select-none"
                style={{
                  width: '681px',
                  height: '56px',
                  borderBottom: '1px solid #E1E1E1',
                }}
              >
                {/* Left: Radio button + Label */}
                <div className="flex items-center gap-[16px]">
                  <div
                    style={{
                      width: '19px',
                      height: '19px',
                      borderRadius: '50%',
                      background: isSelected ? '#000000' : 'transparent',
                      border: isSelected ? 'none' : '1px solid #777777',
                      flexShrink: 0,
                    }}
                  />

                  <span
                    style={{
                      fontFamily: inter,
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: isSelected ? '#000000' : '#777777',
                      height: '19px',
                    }}
                  >
                    {opt.label}
                  </span>
                </div>

                {/* Center: Number of days horizontally centered on the line */}
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    pointerEvents: 'none',
                  }}
                >
                  <span
                    style={{
                      fontFamily: inter,
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: isSelected ? '#000000' : '#777777',
                      height: '19px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {opt.duration}
                  </span>
                </div>

                {/* Right: Price / Free */}
                <div className="ml-auto">
                  <span
                    style={{
                      fontFamily: inter,
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: isSelected ? '#000000' : '#777777',
                      height: '19px',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {opt.price}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* ═══════════════════════════════════════════
     STEP 2 — PAYMENT METHOD SELECTION
     Shows names of payment types & radio buttons ONLY with extra spacing.
  ───────────────────────────────────────── */
  function StepPaymentMethod({ paymentMethod, setPaymentMethod }) {
    const methods = [
      { id: 'credit', label: 'Credit card' },
      { id: 'koko', label: 'koko' },
      { id: 'minpay', label: 'Min Pay' },
    ];

    return (
      <div className="flex flex-col select-none" style={{ width: '681px' }}>
        <span
          style={{
            fontFamily: inter,
            fontWeight: 400,
            fontSize: '16px',
            lineHeight: '100%',
            letterSpacing: '0',
            color: '#000000',
            height: '19px',
            display: 'block',
            marginBottom: '28px',
          }}
        >
          Payment method
        </span>

        <div className="flex flex-col">
          {methods.map((m) => {
            const isSelected = paymentMethod === m.id;
            return (
              <div
                key={m.id}
                onClick={() => setPaymentMethod(m.id)}
                className="flex items-center cursor-pointer select-none"
                style={{
                  width: '681px',
                  height: '56px',
                  gap: '24px',
                  borderBottom: '1px solid #E1E1E1',
                }}
              >
                <div
                  style={{
                    width: '19px',
                    height: '19px',
                    borderRadius: '50%',
                    background: isSelected ? '#000000' : 'transparent',
                    border: isSelected ? 'none' : '1px solid #777777',
                    flexShrink: 0,
                  }}
                />

                <span
                  style={{
                    fontFamily: inter,
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '-0.02em',
                    color: isSelected ? '#000000' : '#777777',
                    height: '19px',
                    flex: 1,
                  }}
                >
                  {m.label}
                </span>

                {m.id === 'credit' && isSelected && (
                  <div className="flex items-center gap-[8px] ml-auto">
                    <div
                      className="flex items-center justify-center"
                      style={{
                        width: '40px',
                        height: '24px',
                        background: '#EB001B',
                        borderRadius: '3px',
                        position: 'relative',
                      }}
                    >
                      <div
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          background: '#F79E1B',
                          position: 'absolute',
                          right: '0',
                        }}
                      />
                    </div>
                    <div
                      className="flex items-center justify-center"
                      style={{ width: '40px', height: '24px', background: '#1434CB', borderRadius: '3px' }}
                    >
                      <span
                        style={{
                          fontFamily: inter,
                          fontSize: '9px',
                          fontWeight: 700,
                          color: '#FFFFFF',
                          fontStyle: 'italic',
                        }}
                      >
                        VISA
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* ─────────────────────────────────────────
     Card Details Formatters
  ───────────────────────────────────────── */
  export const formatCardNumber = (value) => {
    const digits = (value || '').replace(/\D/g, '').slice(0, 16);
    if (!digits) return '';
    const chunks = digits.match(/.{1,4}/g);
    return chunks ? chunks.join(' ') : digits;
  };

  export const formatExpiryDate = (value, isDeleting = false) => {
    let digits = (value || '').replace(/\D/g, '').slice(0, 4);
    if (!digits) return '';

    if (digits.length === 1) {
      if (!isDeleting && parseInt(digits, 10) > 1) {
        return `0${digits}/`;
      }
      return digits;
    }

    let monthNum = parseInt(digits.slice(0, 2), 10);
    let month = digits.slice(0, 2);
    if (monthNum > 12) month = '12';
    if (monthNum === 0 && month.length === 2) month = '01';

    if (digits.length === 2) {
      if (isDeleting && !value.includes('/')) {
        return month;
      }
      return `${month}/`;
    }

    const year = digits.slice(2, 4);
    return `${month}/${year}`;
  };

  export const formatCVC = (value) => {
    return (value || '').replace(/\D/g, '').slice(0, 4);
  };

  /* ═══════════════════════════════════════════
     STEP 3 — PAYMENT DETAILS FORM
     Shown on clicking Next from payment method selection.
  ───────────────────────────────────────── */
  function StepPaymentForm({ paymentForm, setPaymentForm, errors = {} }) {
    function StepPaymentForm({
      paymentForm,
      setPaymentForm,
      errors = {},
      onCardNumberChange,
      onExpireDateChange,
      onCvcChange,
    }) {
      const setField = (field) => (e) =>
        setPaymentForm((f) => ({ ...f, [field]: e.target.value }));

      return (
        <div className="flex flex-col select-none" style={{ width: '681px' }}>
          <span
            style={{
              fontFamily: inter,
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '0',
              color: '#000000',
              height: '19px',
              display: 'block',
              marginBottom: '28px',
            }}
          >
            Payment method
          </span>

          <div className="flex flex-col" style={{ gap: '16px' }}>
            <div className="flex items-center gap-[16px]">
              <LabelInput
                placeholder="Name on the Card"
                value={paymentForm.nameOnCard}
                onChange={setField('nameOnCard')}
                error={errors.nameOnCard}
              />
              <LabelInput
                placeholder="Card Number"
                placeholder="Card Number (0000 0000 0000 0000)"
                value={paymentForm.cardNumber}
                onChange={setField('cardNumber')}
                onChange={onCardNumberChange}
                maxLength={19}
                inputMode="numeric"
                error={errors.cardNumber}
              />
            </div>
            <LabelInput
              placeholder="Address"
              value={paymentForm.address}
              onChange={setField('address')}
              fullWidth
              error={errors.address}
            />
            <div className="flex items-center gap-[16px]">
              <LabelInput
                placeholder="Expire Date (MM/YY)"
                value={paymentForm.expireDate}
                onChange={setField('expireDate')}
                onChange={onExpireDateChange}
                maxLength={5}
                inputMode="numeric"
                error={errors.expireDate}
              />
              <LabelInput
                placeholder="CVC"
                value={paymentForm.cvc}
                onChange={setField('cvc')}
                onChange={onCvcChange}
                type="password"
                maxLength={4}
                inputMode="numeric"
                error={errors.cvc}
              />
            </div>
          </div>
        </div>
      );
    }

    /* ═══════════════════════════════════════════
       STEP 4 — CONFIRMATION FORM
    ───────────────────────────────────────── */
    function StepConfirmation({
      form,
      shipping,
      paymentMethod,
      paymentForm,
      onEditStep,
    }) {
      const shippingLabel = shipping === 'standard' ? 'Standard Shipping' : 'Fast Shipping';
      const paymentLabel =
        paymentMethod === 'credit'
          ? `Credit Card (Ending in ${paymentForm?.cardNumber?.replace(/\s/g, '').slice(-4) || '****'})`
          : paymentMethod === 'koko' ? 'Koko' : 'Cash on Delivery';

      const summaryRows = [
        {
          label: 'Contact information',
          value: `${form.firstName || ''} ${form.lastName || ''}, ${form.email || ''}, ${form.phone || ''}`,
          targetStep: 0,
        },
        {
          label: 'Shipping address',
          value: `${form.street || ''}, ${form.city || ''}, ${form.country || ''} ${form.postalCode || ''}`,
          targetStep: 0,
        },
        {
          label: 'Shipping method',
          value: shippingLabel,
          targetStep: 1,
        },
        {
          label: 'Payment information',
          value: paymentLabel,
          targetStep: 2,
        },
      ];

      return (
        <div className="flex flex-col select-none" style={{ width: '681px' }}>
          <div className="flex flex-col" style={{ gap: '16px' }}>
            {summaryRows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col"
                style={{
                  width: '681px',
                  minHeight: '62px',
                  gap: '8px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid #E1E1E1',
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      fontFamily: inter,
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#000000',
                      height: '19px',
                    }}
                  >
                    {row.label}
                  </span>

                  <button
                    onClick={() => onEditStep(row.targetStep)}
                    className="cursor-pointer hover:opacity-70 transition-opacity"
                    style={{
                      fontFamily: inter,
                      fontWeight: 400,
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      color: '#000000',
                      height: '19px',
                      textDecoration: 'underline',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                    }}
                  >
                    Edit
                  </button>
                </div>

                <span
                  style={{
                    fontFamily: inter,
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '-0.02em',
                    color: '#777777',
                    height: '19px',
                  }}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    /* ═══════════════════════════════════════════
       STEP 5 — THANK YOU ORDER MESSAGE (Left column)
       Centered alignment matching Figma design screenshot:
       width: 495, height: 58 (heading 48px, text-align: center)
       description: width 495, height 60, line-height: 20px, text-align: center
       feel free: width 495, height 20, line-height: 20px, text-align: center
       Back to shopping button: width 331, height 45, centered
    ───────────────────────────────────────── */
    function StepOrderSuccess({ orderNumber, onContinue }) {
      return (
        <div
          className="flex flex-col items-center justify-center select-none"
          style={{ width: '681px', paddingTop: '40px' }}
        >
          <div
            className="flex flex-col items-center text-center"
            style={{ width: '495px', gap: '20px' }}
          >
            {/* Thank you for order!: width:495, height:58, Inter 48px 400, text-align:center */}
            <h1
              style={{
                fontFamily: inter,
                fontWeight: 400,
                fontSize: '48px',
                lineHeight: '100%',
                letterSpacing: '0',
                textAlign: 'center',
                color: '#000000',
                width: '495px',
                minHeight: '58px',
                margin: 0,
              }}
            >
              Thank you for order!
            </h1>

            {/* Your order...: width:495, height:60, Inter 16px 400, line-height:20px, text-align:center */}
            <p
              style={{
                fontFamily: inter,
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '20px',
                letterSpacing: '0',
                textAlign: 'center',
                color: '#000000',
                width: '495px',
                minHeight: '60px',
                margin: 0,
              }}
            >
              Your order #{orderNumber} has been received and is now being processed.
              Once it&apos;s packed, we&apos;ll hand it over to the carrier and you&apos;ll receive a
              tracking number via email.
            </p>

            {/* Feel free...: width:495, height:20, Inter 16px 400, line-height:20px, text-align:center */}
            <p
              style={{
                fontFamily: inter,
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '20px',
                letterSpacing: '0',
                textAlign: 'center',
                color: '#000000',
                width: '495px',
                height: '20px',
                margin: 0,
              }}
            >
              Feel free to continue shopping while we take care of the rest.
            </p>

            {/* Back to Shopping button: width:331, height:45, centered */}
            <button
              onClick={onContinue}
              className="cursor-pointer flex items-center justify-center hover:bg-neutral-800 transition-colors"
              style={{
                width: '331px',
                height: '45px',
                gap: '10px',
                paddingTop: '12px',
                paddingRight: '100px',
                paddingBottom: '12px',
                paddingLeft: '100px',
                background: '#000000',
                border: '1px solid #000000',
                marginTop: '16px',
              }}
            >
              <span
                style={{
                  fontFamily: inter,
                  fontWeight: 400,
                  fontSize: '16px',
                  lineHeight: '100%',
                  letterSpacing: '-0.02em',
                  color: '#FFFFFF',
                  height: '19px',
                  whiteSpace: 'nowrap',
                }}
              >
                Back to Shopping
              </span>
            </button>
          </div>
        </div>
      );
    }

    /* ═══════════════════════════════════════════
       MAIN CHECKOUT PAGE
       Steps:
         0: Information
         1: Shipping
         2: Payment Method Selection
         3: Payment Details Form
         4: Confirmation
         5: Thank you order message (with Cart alongside on the right)
    ───────────────────────────────────────── */
    export const CheckoutPage = () => {
      const { cart, updateQuantity, removeFromCart, clearCart, navigateTo, checkoutStep, currentUser } = useCart();
      const [placedOrderNumber, setPlacedOrderNumber] = useState(null);

      const [localCart, setLocalCart] = useState(() => cart || []);

      useEffect(() => {
        setLocalCart(cart || []);
      }, [cart]);

      const handleUpdateQty = (key, delta) => {
        if (cart.length > 0) {
          updateQuantity(key, delta);
        }
        setLocalCart((prev) =>
          prev
            .map((item) => (item.key === key ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item))
            .filter(Boolean)
        );
      };

      const handleRemoveItem = (key) => {
        if (cart.length > 0) {
          removeFromCart(key);
        }
        setLocalCart((prev) => prev.filter((item) => item.key !== key));
      };

      const displayItems = localCart;
      const subtotal = displayItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

      /* Step state:
         0: Information
         1: Shipping
         2: Payment method selection
         3: Payment details form
         4: Confirmation
         5: Thank you order message
      */
      const [step, setStep] = useState(() => (typeof checkoutStep === 'number' ? checkoutStep : 0));

      /* Form state auto-filled from currentUser */
      const [form, setForm] = useState(() => ({
        firstName: currentUser?.firstName || '',
        lastName: currentUser?.lastName || '',
        email: currentUser?.email || '',
        phone: currentUser?.phone || '',
        country: currentUser?.country || currentUser?.address?.country || '',
        city: currentUser?.city || currentUser?.address?.city || '',
        street: currentUser?.street || currentUser?.address?.street || '',
        postalCode: currentUser?.postalCode || currentUser?.address?.postalCode || '',
      }));

      useEffect(() => {
        if (currentUser) {
          setForm((prev) => ({
            firstName: prev.firstName || currentUser.firstName || '',
            lastName: prev.lastName || currentUser.lastName || '',
            email: prev.email || currentUser.email || '',
            phone: prev.phone || currentUser.phone || '',
            country: prev.country || currentUser.country || currentUser.address?.country || '',
            city: prev.city || currentUser.city || currentUser.address?.city || '',
            street: prev.street || currentUser.street || currentUser.address?.street || '',
            postalCode: prev.postalCode || currentUser.postalCode || currentUser.address?.postalCode || '',
          }));
        }
      }, [currentUser]);

      const [infoErrors, setInfoErrors] = useState({});
      const [infoErrorMsg, setInfoErrorMsg] = useState('');

      const validateInformation = () => {
        const errs = {};
        if (!form.firstName?.trim()) errs.firstName = true;
        if (!form.lastName?.trim()) errs.lastName = true;
        if (!form.email?.trim()) errs.email = true;
        if (!form.phone?.trim()) errs.phone = true;
        if (!form.country?.trim()) errs.country = true;
        if (!form.city?.trim()) errs.city = true;
        if (!form.street?.trim()) errs.street = true;
        if (!form.postalCode?.trim()) errs.postalCode = true;

        setInfoErrors(errs);

        if (Object.keys(errs).length > 0) {
          setInfoErrorMsg('Please fill in all required fields (Contact & Shopping address) before proceeding.');
          return false;
        }

        if (displayItems.length === 0) {
          setInfoErrorMsg('Your cart is empty. Please add products to your cart before proceeding.');
          return false;
        }

        setInfoErrorMsg('');
        return true;
      };

      const [shipping, setShipping] = useState('standard');
      const [paymentMethod, setPaymentMethod] = useState('credit');
      const [paymentForm, setPaymentForm] = useState({
        nameOnCard: '',
        cardNumber: '',
        address: '',
        expireDate: '',
        cvc: '',
      });

      useEffect(() => {
        if (paymentMethod === 'credit') {
          setPaymentForm((prev) => ({
            ...prev,
            nameOnCard: prev.nameOnCard || `${form.firstName || ''} ${form.lastName || ''}`.trim(),
            address: prev.address || form.street || currentUser?.street || '',
          }));
        }
      }, [paymentMethod, form.firstName, form.lastName, form.street, currentUser]);

      const [paymentErrors, setPaymentErrors] = useState({});
      const [paymentErrorMsg, setPaymentErrorMsg] = useState('');

      const handleCardNumberChange = (e) => {
        const formatted = formatCardNumber(e.target.value);
        setPaymentForm((prev) => ({ ...prev, cardNumber: formatted }));
        if (paymentErrors.cardNumber) {
          setPaymentErrors((prev) => ({ ...prev, cardNumber: false }));
          setPaymentErrorMsg('');
        }
      };

      const handleExpireDateChange = (e) => {
        const isDeleting = e.nativeEvent?.inputType === 'deleteContentBackward';
        const formatted = formatExpiryDate(e.target.value, isDeleting);
        setPaymentForm((prev) => ({ ...prev, expireDate: formatted }));
        if (paymentErrors.expireDate) {
          setPaymentErrors((prev) => ({ ...prev, expireDate: false }));
          setPaymentErrorMsg('');
        }
      };

      const handleCvcChange = (e) => {
        const formatted = formatCVC(e.target.value);
        setPaymentForm((prev) => ({ ...prev, cvc: formatted }));
        if (paymentErrors.cvc) {
          setPaymentErrors((prev) => ({ ...prev, cvc: false }));
          setPaymentErrorMsg('');
        }
      };

      const validatePayment = () => {
        if (paymentMethod !== 'credit') return true;

        const errs = {};
        if (!paymentForm.nameOnCard?.trim()) errs.nameOnCard = true;
        if (!paymentForm.cardNumber?.trim()) errs.cardNumber = true;
        if (!paymentForm.address?.trim()) errs.address = true;
        if (!paymentForm.expireDate?.trim()) errs.expireDate = true;
        if (!paymentForm.cvc?.trim()) errs.cvc = true;
        const cardDigits = (paymentForm.cardNumber || '').replace(/\D/g, '');
        const cvcDigits = (paymentForm.cvc || '').replace(/\D/g, '');
        const expiryMatch = (paymentForm.expireDate || '').trim().match(/^(0[1-9]|1[0-2])\/(\d{2})$/);

        if (!paymentForm.nameOnCard?.trim() || paymentForm.nameOnCard.trim().length < 2) {
          errs.nameOnCard = true;
        }

        if (!cardDigits || cardDigits.length !== 16) {
          errs.cardNumber = true;
        }

        if (!paymentForm.address?.trim()) {
          errs.address = true;
        }

        let isExpired = false;
        if (!expiryMatch) {
          errs.expireDate = true;
        } else {
          const expMonth = parseInt(expiryMatch[1], 10);
          const expYear = parseInt('20' + expiryMatch[2], 10);
          const now = new Date();
          const currentYear = now.getFullYear();
          const currentMonth = now.getMonth() + 1;
          if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
            errs.expireDate = true;
            isExpired = true;
          }
        }

        if (!cvcDigits || (cvcDigits.length !== 3 && cvcDigits.length !== 4)) {
          errs.cvc = true;
        }

        setPaymentErrors(errs);

        if (Object.keys(errs).length > 0) {
          setPaymentErrorMsg('Please fill in all credit card details before proceeding.');
          if (errs.cardNumber && (!cardDigits || cardDigits.length !== 16)) {
            setPaymentErrorMsg('Please enter a valid 16-digit card number (e.g. 1234 5678 9012 3456).');
          } else if (isExpired) {
            setPaymentErrorMsg('The card expiration date has already expired.');
          } else if (errs.expireDate) {
            setPaymentErrorMsg('Please enter a valid expiry date in MM/YY format (e.g. 12/28).');
          } else if (errs.cvc) {
            setPaymentErrorMsg('Please enter a valid 3 or 4 digit CVC code.');
          } else if (errs.nameOnCard) {
            setPaymentErrorMsg('Please enter the name on the card.');
          } else if (errs.address) {
            setPaymentErrorMsg('Please enter the billing address for the card.');
          } else {
            setPaymentErrorMsg('Please fill in all credit card details correctly before proceeding.');
          }
          return false;
        }

        setPaymentErrorMsg('');
        return true;
      };

      const handleNextFromPayment = () => {
        if (validatePayment()) {
          advance(3);
        }
      };

      const shippingCost = step >= 1 ? (shipping === 'fast' ? 500 : 400) : 0;
      const total = subtotal + shippingCost;
      const [orderNumber] = useState(() => Math.floor(10000 + Math.random() * 90000));

      /* Map step to visual stepper tab (0: Information, 1: Shipping, 2: Payment, 3: Confirmation) */
      const currentTab = step === 0 ? 0 : step === 1 ? 1 : step === 2 || step === 3 ? 2 : 3;

      /* Completed tabs for checkmark badges */
      const completedTabs = [];
      if (step > 0) completedTabs.push(0);
      if (step > 1) completedTabs.push(1);
      if (step > 3) completedTabs.push(2);
      if (step > 4) completedTabs.push(3);

      const advance = (from) => {
        if (from === 2) {
          if (paymentMethod === 'credit') {
            setStep(3);
          } else {
            setStep(4);
          }
        } else {
          setStep(from + 1);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      const goBack = (to) => {
        setStep(to);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      const handlePlaceOrder = async () => {
        try {
          const orderPayload = {
            form,
            items: displayItems,
            subtotal,
            shippingMethod: shipping,
            shippingCost,
            totalAmount: total,
            paymentMethod,
            paymentForm
          };
          const res = await customerApi.createOrder(orderPayload);
          if (res && res.success && res.order) {
            setPlacedOrderNumber(res.order.orderNumber);
          }
        } catch (e) {
          console.warn('Real-time order creation warning:', e);
        }
        if (clearCart) clearCart();
        setStep(5);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };

      const formatLKR = (n) =>
        `LKR ${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

      return (
        <div className="w-full bg-white select-none">
          {/* ========================================================================= */}
          {/* 1. DESKTOP VIEW (md: and above - exact 1440px desktop specs unchanged)    */}
          {/* ========================================================================= */}
          <div className="hidden md:block w-full min-h-screen pt-[120px] pb-24">
            {/* 1440px canvas container with 40px left & right margins */}
            <div className="w-full max-w-[1440px] mx-auto px-[40px]">

              {/* 2-column layout ACTIVE FOR ALL STEPS 0 through 5 (including Thank you message) */}
              <div className="w-full flex flex-col">

                {/* ── ROW 1: Sections navigation (left) & Cart title (right) ON THE EXACT SAME LINE ── */}
                <div
                  className="flex items-start justify-between select-none"
                  style={{ width: '100%', marginBottom: '40px' }}
                >
                  {/* Left: Stepper Tabs (width: 681px) - hidden on Thank you screen */}
                  <div style={{ width: '681px' }}>
                    {step < 5 && (
                      <StepperTabs
                        currentTab={currentTab}
                        completedTabs={completedTabs}
                        onTabClick={(tabIdx) => {
                          if (tabIdx === 0 && step > 0) setStep(0);
                          if (tabIdx === 1 && step > 1) setStep(1);
                          if (tabIdx === 2 && step > 2) setStep(2);
                          if (tabIdx === 3 && step > 3) setStep(4);
                        }}
                      />
                    )}
                  </div>

                  {/* Right: Cart heading (width: 561px) */}
                  <div style={{ width: '561px' }}>
                    <h2
                      style={{
                        fontFamily: inter,
                        fontWeight: 400,
                        fontSize: '40px',
                        lineHeight: '100%',
                        letterSpacing: '0',
                        color: '#000000',
                        margin: 0,
                        height: '40px',
                      }}
                    >
                      Cart
                    </h2>
                  </div>
                </div>

                {/* ── ROW 2: Form content / Thank you message (left) & Cart items breakdown (right) ── */}
                <div
                  className="flex items-start justify-between select-none"
                  style={{ width: '100%' }}
                >
                  {/* Left column (width 681px) */}
                  <div style={{ width: '681px', minHeight: '440px' }}>
                    {step === 0 && (
                      <StepInformation form={form} setForm={setForm} errors={infoErrors} />
                    )}
                    {step === 1 && (
                      <StepShipping shipping={shipping} setShipping={setShipping} />
                    )}
                    {step === 2 && (
                      <StepPaymentMethod
                        paymentMethod={paymentMethod}
                        setPaymentMethod={setPaymentMethod}
                      />
                    )}
                    {step === 3 && (
                      <StepPaymentForm
                        paymentForm={paymentForm}
                        setPaymentForm={setPaymentForm}
                        errors={paymentErrors}
                        onCardNumberChange={handleCardNumberChange}
                        onExpireDateChange={handleExpireDateChange}
                        onCvcChange={handleCvcChange}
                      />
                    )}
                    {step === 4 && (
                      <StepConfirmation
                        form={form}
                        shipping={shipping}
                        paymentMethod={paymentMethod}
                        paymentForm={paymentForm}
                        onEditStep={(targetStep) => setStep(targetStep)}
                      />
                    )}
                    {step === 5 && (
                      <StepOrderSuccess
                        orderNumber={placedOrderNumber || orderNumber}
                        onContinue={() => navigateTo('home')}
                      />
                    )}
                  </div>

                  {/* Right cart items breakdown (width 561px) */}
                  <div style={{ width: '561px' }}>
                    <CartItemsBreakdown
                      items={displayItems}
                      subtotal={subtotal}
                      updateQuantity={handleUpdateQty}
                      removeItem={handleRemoveItem}
                      shippingCost={shippingCost}
                    />
                  </div>
                </div>

                {/* ── ROW 3: Next/Back button (left) & Total line (right) ON THE EXACT SAME LINE ── */}
                <div
                  className="flex items-center justify-between select-none"
                  style={{ width: '100%', marginTop: '32px' }}
                >
                  {/* Left: Next button (or Back + Next) (width 681px) */}
                  <div style={{ width: '681px' }}>
                    {step === 0 && (
                      <div className="flex flex-col items-end gap-2">
                        {infoErrorMsg && (
                          <span className="text-[12px] text-red-500 font-normal">
                            {infoErrorMsg}
                          </span>
                        )}
                        <NextButton
                          onClick={() => {
                            if (validateInformation()) {
                              advance(0);
                            }
                          }}
                        />
                      </div>
                    )}
                    {step === 1 && (
                      <div className="flex items-center gap-[16px]">
                        <BackButton onClick={() => goBack(0)} />
                        <NextButton onClick={() => advance(1)} />
                      </div>
                    )}
                    {step === 2 && (
                      <div className="flex items-center gap-[16px]">
                        <BackButton onClick={() => goBack(1)} />
                        <NextButton onClick={() => advance(2)} />
                      </div>
                    )}
                    {step === 3 && (
                      <div className="flex flex-col items-start gap-2">
                        {paymentErrorMsg && (
                          <span className="text-[12px] text-red-500 font-normal">
                            {paymentErrorMsg}
                          </span>
                        )}
                        <div className="flex items-center gap-[16px]">
                          <BackButton onClick={() => goBack(2)} />
                          <NextButton onClick={handleNextFromPayment} />
                        </div>
                      </div>
                    )}
                    {step === 4 && (
                      <div className="flex items-center gap-[16px]">
                        <BackButton onClick={() => goBack(paymentMethod === 'credit' ? 3 : 2)} />
                        <NextButton onClick={handlePlaceOrder} label="Place Order" />
                      </div>
                    )}
                    {step === 5 && (
                      <div style={{ width: '681px', height: '45px' }} />
                    )}
                  </div>

                  {/* Right: Total row (width 561px) */}
                  <div style={{ width: '561px' }}>
                    <div
                      className="flex items-center justify-between"
                      style={{ width: '561px', height: '45px' }}
                    >
                      <span
                        style={{
                          fontFamily: inter,
                          fontWeight: 400,
                          fontSize: '20px',
                          lineHeight: '100%',
                          letterSpacing: '0',
                          color: '#000000',
                        }}
                      >
                        Total:
                      </span>
                      <span
                        style={{
                          fontFamily: inter,
                          fontWeight: 400,
                          fontSize: '20px',
                          lineHeight: '100%',
                          letterSpacing: '0',
                          color: '#000000',
                        }}
                      >
                        {formatLKR(shippingCost === 0 ? subtotal : total)}
                      </span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* ========================================================================= */}
          {/* 2. MOBILE VIEW (< md) - Exact Figma Specifications & Screenshots 1-5      */}
          {/* ========================================================================= */}
          <div
            className="block md:hidden w-full min-h-screen pt-[56px] pb-6 bg-white select-none flex flex-col justify-between"
            style={{ fontFamily: inter }}
          >
            <div>
              {/* TOTAL GRAY BAR */}
              {step < 5 && (
                <div
                  className="w-full bg-[#F5F5F5] px-3.5 sm:px-4 flex items-center justify-between"
                  style={{ height: '56px' }}
                >
                  {/* Total: 16px Inter Regular, -2%, #000000 */}
                  <span
                    className="text-black font-normal"
                    style={{
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em'
                    }}
                  >
                    Total
                  </span>

                  {/* Price: 16px Inter Medium 500, -2%, #000000 */}
                  <span
                    className="text-black font-medium"
                    style={{
                      fontSize: '16px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em'
                    }}
                  >
                    {formatLKR(step === 0 ? subtotal : total)}
                  </span>
                </div>
              )}

              {/* STEPPER TABS HEADER */}
              {step < 5 && (
                <div className="w-full px-3.5 sm:px-4 mt-5">
                  <div className="w-full border-b border-[#ECECEC] flex items-center justify-between relative pb-1">
                    {STEPS.map((stepName, idx) => {
                      const isActive = idx === currentTab;
                      const isCompleted = completedTabs.includes(idx);

                      return (
                        <button
                          key={stepName}
                          type="button"
                          onClick={() => {
                            if (idx === 0 && step > 0) setStep(0);
                            if (idx === 1 && step > 1) setStep(1);
                            if (idx === 2 && step > 2) setStep(2);
                            if (idx === 3 && step > 3) setStep(4);
                          }}
                          className="flex flex-col items-start cursor-pointer p-0 bg-transparent border-none relative pb-1"
                        >
                          <div className="flex items-center gap-1">
                            <span
                              className={isActive ? 'text-black font-normal' : 'text-[#777777] font-normal'}
                              style={{
                                fontSize: '10px',
                                lineHeight: '100%',
                                letterSpacing: '-0.02em'
                              }}
                            >
                              {stepName}
                            </span>
                            {isCompleted && (
                              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="shrink-0">
                                <circle cx="5" cy="5" r="4.5" stroke="#777777" strokeWidth="0.8" />
                                <path d="M3 5L4.5 6.5L7 3.5" stroke="#777777" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            )}
                          </div>

                          {/* Active tab underline */}
                          {isActive && (
                            <span
                              className="absolute bottom-0 left-0 right-0 h-[1px] bg-black"
                              style={{ width: '100%' }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP CONTENT CONTAINER */}
              <div className="w-full px-3.5 sm:px-4 mt-5">
                {/* STEP 0: Information (ss 2) */}
                {step === 0 && (
                  <div className="w-full flex flex-col justify-between min-h-[557px]">
                    <div>
                      {/* Contact * row */}
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="text-black font-normal"
                          style={{ fontSize: '16px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                        >
                          Contact *
                        </span>
                        <button
                          type="button"
                          onClick={() => navigateTo('login')}
                          className="text-black font-normal underline cursor-pointer p-0 bg-transparent border-none"
                          style={{ fontSize: '10px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                        >
                          Sign in
                        </button>
                      </div>

                      {/* Contact inputs: 4 inputs with gap 8px */}
                      <div className="flex flex-col gap-2">
                        <input
                          type="text"
                          placeholder="First Name"
                          value={form.firstName}
                          onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                          className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                        />
                        <input
                          type="text"
                          placeholder="Last Name"
                          value={form.lastName}
                          onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
                          className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                        />
                        <input
                          type="email"
                          placeholder="Email"
                          value={form.email}
                          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                          className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                        />
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          value={form.phone}
                          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                          className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                        />
                      </div>

                      {/* Delivery * title */}
                      <div className="mt-6 mb-3">
                        <span
                          className="text-black font-normal"
                          style={{ fontSize: '16px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                        >
                          Delivery *
                        </span>
                      </div>

                      {/* Delivery inputs: 4 inputs with gap 8px */}
                      <div className="flex flex-col gap-2">
                        <input
                          type="text"
                          placeholder="Country"
                          value={form.country}
                          onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                          className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                        />
                        <input
                          type="text"
                          placeholder="City"
                          value={form.city}
                          onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                          className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                        />
                        <input
                          type="text"
                          placeholder="Address"
                          value={form.address}
                          onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                          className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                        />
                        <input
                          type="text"
                          placeholder="Postal Code"
                          value={form.postalCode}
                          onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))}
                          className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                        />
                      </div>

                      {/* Error message */}
                      {infoErrorMsg && (
                        <span className="text-[11px] text-red-500 font-normal mt-2 block">
                          {infoErrorMsg}
                        </span>
                      )}
                    </div>

                    {/* Back & Next buttons */}
                    <div className="flex items-center gap-[11px] mt-8">
                      <button
                        type="button"
                        onClick={() => navigateTo('shop')}
                        className="flex-1 h-[45px] border border-black bg-white text-black font-normal text-[16px] cursor-pointer hover:bg-neutral-50 active:scale-[0.99] transition-all flex items-center justify-center"
                        style={{ letterSpacing: '-0.02em' }}
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (validateInformation()) {
                            advance(0);
                          }
                        }}
                        className="flex-1 h-[45px] border border-black bg-black text-white font-normal text-[16px] cursor-pointer hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center"
                        style={{ letterSpacing: '-0.02em' }}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 1: Shipping Method (ss 3) */}
                {step === 1 && (
                  <div className="w-full flex flex-col justify-between min-h-[557px]">
                    <div>
                      <div className="mb-4">
                        <span
                          className="text-black font-normal"
                          style={{ fontSize: '16px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                        >
                          Shipping Method *
                        </span>
                      </div>

                      {/* Fardar Express 3-5 Days LKR 400.00 */}
                      <div
                        onClick={() => setShipping('standard')}
                        className="w-full flex items-center justify-between py-3 cursor-pointer select-none border-b border-[#ECECEC]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded-full border border-black flex items-center justify-center shrink-0">
                            {shipping === 'standard' && <div className="w-2 h-2 rounded-full bg-black" />}
                          </div>
                          <span
                            className="text-black font-normal text-[12px]"
                            style={{ letterSpacing: '-0.02em' }}
                          >
                            Fardar Express
                          </span>
                        </div>

                        <span
                          className="text-black font-normal text-[10px]"
                          style={{ letterSpacing: '-0.02em' }}
                        >
                          3-5 Days
                        </span>

                        <span
                          className="text-black font-normal text-[12px]"
                          style={{ letterSpacing: '-0.02em' }}
                        >
                          LKR 400.00
                        </span>
                      </div>
                    </div>

                    {/* Back & Next buttons */}
                    <div className="flex items-center gap-[11px] mt-8">
                      <button
                        type="button"
                        onClick={() => goBack(0)}
                        className="flex-1 h-[45px] border border-black bg-white text-black font-normal text-[16px] cursor-pointer hover:bg-neutral-50 active:scale-[0.99] transition-all flex items-center justify-center"
                        style={{ letterSpacing: '-0.02em' }}
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => advance(1)}
                        className="flex-1 h-[45px] border border-black bg-black text-white font-normal text-[16px] cursor-pointer hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center"
                        style={{ letterSpacing: '-0.02em' }}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2: Payment Method Selection (ss 4) */}
                {step === 2 && (
                  <div className="w-full flex flex-col justify-between min-h-[557px]">
                    <div>
                      <div className="mb-4">
                        <span
                          className="text-black font-normal"
                          style={{ fontSize: '16px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                        >
                          Payment Method *
                        </span>
                      </div>

                      {/* Credit or Debit Card */}
                      <div
                        onClick={() => setPaymentMethod('credit')}
                        className="w-full flex items-center justify-between py-3 cursor-pointer select-none border-b border-[#ECECEC]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded-full border border-black flex items-center justify-center shrink-0">
                            {paymentMethod === 'credit' && <div className="w-2 h-2 rounded-full bg-black" />}
                          </div>
                          <span
                            className="text-black font-normal text-[12px]"
                            style={{ letterSpacing: '-0.02em' }}
                          >
                            Credit or Debit Card
                          </span>
                        </div>

                        {/* Mastercard & Visa badges */}
                        <div className="flex items-center gap-2">
                          <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
                            <circle cx="8" cy="8" r="6" fill="#EB001B" />
                            <circle cx="16" cy="8" r="6" fill="#F79E1B" fillOpacity="0.8" />
                          </svg>
                          <span className="text-[10px] font-bold italic tracking-tighter text-[#1A1F71]">
                            VISA
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Back & Next buttons */}
                    <div className="flex items-center gap-[11px] mt-8">
                      <button
                        type="button"
                        onClick={() => goBack(1)}
                        className="flex-1 h-[45px] border border-black bg-white text-black font-normal text-[16px] cursor-pointer hover:bg-neutral-50 active:scale-[0.99] transition-all flex items-center justify-center"
                        style={{ letterSpacing: '-0.02em' }}
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => advance(2)}
                        className="flex-1 h-[45px] border border-black bg-black text-white font-normal text-[16px] cursor-pointer hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center"
                        style={{ letterSpacing: '-0.02em' }}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: Payment Details Form (ss 5) */}
                {step === 3 && (
                  <div className="w-full flex flex-col justify-between min-h-[557px]">
                    <div>
                      <div className="mb-4">
                        <span
                          className="text-black font-normal"
                          style={{ fontSize: '16px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                        >
                          Payment Method *
                        </span>
                      </div>

                      {/* Payment inputs */}
                      <div className="flex flex-col gap-2">
                        <input
                          type="text"
                          placeholder="Name on the Card"
                          value={paymentForm.nameOnCard}
                          onChange={(e) => setPaymentForm((pf) => ({ ...pf, nameOnCard: e.target.value }))}
                          className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                          onChange={(e) => {
                            setPaymentForm((pf) => ({ ...pf, nameOnCard: e.target.value }));
                            if (paymentErrors.nameOnCard) {
                              setPaymentErrors((prev) => ({ ...prev, nameOnCard: false }));
                              setPaymentErrorMsg('');
                            }
                          }}
                          className={`w-full h-[44px] border ${paymentErrors.nameOnCard ? 'border-red-500' : 'border-[#E1E1E1]'} bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black`}
                        />
                        <input
                          type="text"
                          placeholder="Card Number"
                          placeholder="Card Number (0000 0000 0000 0000)"
                          value={paymentForm.cardNumber}
                          onChange={(e) => setPaymentForm((pf) => ({ ...pf, cardNumber: e.target.value }))}
                          className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                          onChange={handleCardNumberChange}
                          maxLength={19}
                          inputMode="numeric"
                          className={`w-full h-[44px] border ${paymentErrors.cardNumber ? 'border-red-500' : 'border-[#E1E1E1]'} bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black`}
                        />
                        <input
                          type="text"
                          placeholder="Address"
                          value={paymentForm.address}
                          onChange={(e) => setPaymentForm((pf) => ({ ...pf, address: e.target.value }))}
                          className="w-full h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                          onChange={(e) => {
                            setPaymentForm((pf) => ({ ...pf, address: e.target.value }));
                            if (paymentErrors.address) {
                              setPaymentErrors((prev) => ({ ...prev, address: false }));
                              setPaymentErrorMsg('');
                            }
                          }}
                          className={`w-full h-[44px] border ${paymentErrors.address ? 'border-red-500' : 'border-[#E1E1E1]'} bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black`}
                        />
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Expiry Date"
                            placeholder="Expire Date (MM/YY)"
                            value={paymentForm.expireDate}
                            onChange={(e) => setPaymentForm((pf) => ({ ...pf, expireDate: e.target.value }))}
                            className="w-1/2 h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                            onChange={handleExpireDateChange}
                            maxLength={5}
                            inputMode="numeric"
                            className={`w-1/2 h-[44px] border ${paymentErrors.expireDate ? 'border-red-500' : 'border-[#E1E1E1]'} bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black`}
                          />
                          <input
                            type="text"
                            placeholder="CVC"
                            value={paymentForm.cvc}
                            onChange={(e) => setPaymentForm((pf) => ({ ...pf, cvc: e.target.value }))}
                            className="w-1/2 h-[44px] border border-[#E1E1E1] bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black"
                            onChange={handleCvcChange}
                            maxLength={4}
                            inputMode="numeric"
                            className={`w-1/2 h-[44px] border ${paymentErrors.cvc ? 'border-red-500' : 'border-[#E1E1E1]'} bg-white px-4 text-[10px] text-black placeholder:text-[#777777] focus:outline-none focus:border-black`}
                          />
                        </div>
                      </div>

                      {/* Error message */}
                      {paymentErrorMsg && (
                        <span className="text-[11px] text-red-500 font-normal mt-2 block">
                          {paymentErrorMsg}
                        </span>
                      )}
                    </div>

                    {/* Back & Next buttons */}
                    <div className="flex items-center gap-[11px] mt-8">
                      <button
                        type="button"
                        onClick={() => goBack(2)}
                        className="flex-1 h-[45px] border border-black bg-white text-black font-normal text-[16px] cursor-pointer hover:bg-neutral-50 active:scale-[0.99] transition-all flex items-center justify-center"
                        style={{ letterSpacing: '-0.02em' }}
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={handleNextFromPayment}
                        className="flex-1 h-[45px] border border-black bg-black text-white font-normal text-[16px] cursor-pointer hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center"
                        style={{ letterSpacing: '-0.02em' }}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 4: Confirmation */}
                {step === 4 && (
                  <div className="w-full flex flex-col justify-between min-h-[557px]">
                    <div className="w-full">
                      {/* 1. Contact information */}
                      <div className="flex items-center justify-between">
                        <span
                          className="text-black font-normal"
                          style={{ fontSize: '12px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                        >
                          Contact information
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(0)}
                          className="text-black font-normal underline cursor-pointer bg-transparent border-none p-0"
                          style={{
                            fontSize: '12px',
                            lineHeight: '100%',
                            letterSpacing: '-0.02em',
                            textUnderlineOffset: '2px'
                          }}
                        >
                          Edit
                        </button>
                      </div>
                      <p
                        className="text-[#777777] font-normal m-0 mt-1"
                        style={{ fontSize: '10px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                      >
                        {[
                          [form.firstName, form.lastName].filter(Boolean).join(' ') || 'S Perera',
                          form.email || 'sperera111@gmail.com',
                          form.phone || '+94 70 320 2004'
                        ].filter(Boolean).join(', ')}
                      </p>
                      <div className="w-full border-b border-[#ECECEC] mt-3.5 mb-3.5" />

                      {/* 2. Shipping Address */}
                      <div className="flex items-center justify-between">
                        <span
                          className="text-black font-normal"
                          style={{ fontSize: '12px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                        >
                          Shipping Address
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(0)}
                          className="text-black font-normal underline cursor-pointer bg-transparent border-none p-0"
                          style={{
                            fontSize: '12px',
                            lineHeight: '100%',
                            letterSpacing: '-0.02em',
                            textUnderlineOffset: '2px'
                          }}
                        >
                          Edit
                        </button>
                      </div>
                      <p
                        className="text-[#777777] font-normal m-0 mt-1"
                        style={{ fontSize: '10px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                      >
                        {[
                          form.country || 'Sri Lanka',
                          form.city || 'Colombo',
                          form.address || '174/22 horana',
                          form.postalCode || '12000'
                        ].filter(Boolean).join(', ')}
                      </p>
                      <div className="w-full border-b border-[#ECECEC] mt-3.5 mb-3.5" />

                      {/* 3. Delivery Method */}
                      <div className="flex items-center justify-between">
                        <span
                          className="text-black font-normal"
                          style={{ fontSize: '12px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                        >
                          Delivery Method
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-black font-normal underline cursor-pointer bg-transparent border-none p-0"
                          style={{
                            fontSize: '12px',
                            lineHeight: '100%',
                            letterSpacing: '-0.02em',
                            textUnderlineOffset: '2px'
                          }}
                        >
                          Edit
                        </button>
                      </div>
                      <p
                        className="text-[#777777] font-normal m-0 mt-1"
                        style={{ fontSize: '10px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                      >
                        {shipping === 'fast' ? 'Express Delivery' : 'Fardar Express'}
                      </p>
                      <div className="w-full border-b border-[#ECECEC] mt-3.5 mb-3.5" />

                      {/* 4. Payment Information */}
                      <div className="flex items-center justify-between">
                        <span
                          className="text-black font-normal"
                          style={{ fontSize: '12px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                        >
                          Payment Information
                        </span>
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="text-black font-normal underline cursor-pointer bg-transparent border-none p-0"
                          style={{
                            fontSize: '12px',
                            lineHeight: '100%',
                            letterSpacing: '-0.02em',
                            textUnderlineOffset: '2px'
                          }}
                        >
                          Edit
                        </button>
                      </div>
                      <p
                        className="text-[#777777] font-normal m-0 mt-1"
                        style={{ fontSize: '10px', lineHeight: '100%', letterSpacing: '-0.02em' }}
                      >
                        {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Credit or Debit Card'}
                        {paymentMethod === 'credit'
                          ? `Credit Card (Ending in ${paymentForm?.cardNumber?.replace(/\s/g, '').slice(-4) || '****'})`
                          : paymentMethod === 'koko' ? 'Koko' : 'Cash on Delivery'}
                      </p>
                      <div className="w-full border-b border-[#ECECEC] mt-3.5 mb-3.5" />
                    </div>

                    {/* Back & Place Order buttons */}
                    <div className="flex items-center gap-[11px] mt-8">
                      <button
                        type="button"
                        onClick={() => goBack(3)}
                        className="flex-1 h-[45px] border border-black bg-white text-black font-normal text-[16px] cursor-pointer hover:bg-neutral-50 active:scale-[0.99] transition-all flex items-center justify-center"
                        style={{ letterSpacing: '-0.02em' }}
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={handlePlaceOrder}
                        className="flex-1 h-[45px] border border-black bg-black text-white font-normal text-[16px] cursor-pointer hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center"
                        style={{ letterSpacing: '-0.02em' }}
                      >
                        Place Order
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 5: Order Success */}
                {step === 5 && (
                  <div className="w-full flex flex-col items-center text-center pt-[140px] pb-6 px-1">
                    {/* Thank you for order! */}
                    <h2
                      className="text-black font-normal text-center m-0"
                      style={{
                        fontSize: '24px',
                        lineHeight: '100%',
                        letterSpacing: '0',
                        width: '100%',
                        maxWidth: '349px',
                      }}
                    >
                      Thank you for order!
                    </h2>

                    {/* Your oder 97227 has been received... */}
                    <p
                      className="text-black text-center font-normal m-0 mt-5"
                      style={{
                        fontSize: '12px',
                        lineHeight: '18px',
                        letterSpacing: '-0.02em',
                        width: '100%',
                        maxWidth: '349px',
                      }}
                    >
                      Your oder <strong className="font-semibold text-black">{placedOrderNumber || orderNumber || '97227'}</strong> has been received and is now being processed.once it’s packed, we’ll hand it over to the carrier and you’ll receivea tracking number via email.
                    </p>

                    {/* Feel free to continue shopping while we take care of the rest. */}
                    <p
                      className="text-black text-center font-normal m-0 mt-5"
                      style={{
                        fontSize: '12px',
                        lineHeight: '20px',
                        letterSpacing: '-0.02em',
                        width: '100%',
                        maxWidth: '349px',
                      }}
                    >
                      Feel free to continue shopping while we take care of the rest.
                    </p>

                    {/* Back to Shopping button */}
                    <button
                      type="button"
                      onClick={() => navigateTo('shop')}
                      className="w-full max-w-[349px] h-[45px] bg-black text-white text-[16px] font-normal border border-black cursor-pointer hover:bg-neutral-800 transition-colors flex items-center justify-center mt-8"
                      style={{ letterSpacing: '-0.02em' }}
                    >
                      Back to Shopping
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* BOTTOM COPYRIGHT & INDICATOR BAR */}
            <div className="w-full px-3.5 sm:px-4 mt-6 text-center">
              {/* © 2026 Aleyna Clothing */}
              <p
                className="text-center text-[#777777] font-normal m-0"
                style={{
                  fontSize: '8px',
                  lineHeight: '24px',
                  letterSpacing: '-0.02em'
                }}
              >
                © 2026 Aleyna Clothing
              </p>

              {/* Home indicator bar */}
              <div className="w-[134px] h-[5px] bg-black rounded-full mx-auto mt-1" />
            </div>

          </div>
        </div>
      );
    };

    export default CheckoutPage;
