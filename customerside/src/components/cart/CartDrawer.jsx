import React from 'react';
import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartSubtotal,
    cartCount,
    navigateTo
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact desktop specs unchanged)            */}
      {/* ========================================================================= */}
      <div className="hidden md:flex fixed inset-0 z-50 justify-end select-none">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          onClick={() => setIsCartOpen(false)}
        />

        {/* Drawer */}
        <div className="relative w-full max-w-[420px] bg-white h-full shadow-2xl flex flex-col justify-between z-10 animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-gray-900" />
              <h2 className="text-[18px] font-medium text-gray-950 font-sans">
                Your Shopping Bag ({cartCount})
              </h2>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-gray-500 hover:text-black cursor-pointer transition-colors"
              aria-label="Close bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="bg-[#faf8f5] px-6 py-3 border-b border-gray-200/60 text-xs">
            {cartSubtotal >= 25000 ? (
              <span className="text-emerald-700 font-medium">
                🎉 You unlocked Free Express Delivery!
              </span>
            ) : (
              <span className="text-gray-600">
                Add <span className="font-semibold text-black">LKR {(25000 - cartSubtotal).toLocaleString()}</span> more for <span className="font-medium text-black">Free Express Delivery</span>
              </span>
            )}
            <div className="w-full bg-gray-200 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-black h-full transition-all duration-500"
                style={{ width: `${Math.min(100, (cartSubtotal / 25000) * 100)}%` }}
              />
            </div>
          </div>

          {/* Items list */}
          <div className="flex-1 overflow-y-auto p-6 divide-y divide-gray-100">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mb-4">
                  <ShoppingBag className="w-8 h-8 stroke-1" />
                </div>
                <p className="text-[16px] font-medium text-gray-900">Your bag is empty</p>
                <p className="text-xs text-gray-500 mt-1 max-w-[220px]">
                  Discover our curated drops & timeless essentials.
                </p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigateTo('shop', 'All');
                  }}
                  className="mt-6 bg-black text-white px-6 py-2.5 text-xs font-medium uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.key} className="py-4 flex gap-4">
                  {/* Image */}
                  <div className="w-20 h-24 bg-gray-100 shrink-0 overflow-hidden rounded-xs">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-[13px] font-medium text-gray-900 line-clamp-1">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.key)}
                          className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer p-0.5"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[11px] text-gray-500 mt-0.5 space-x-2">
                        <span>Size: <strong className="text-gray-700">{item.size}</strong></span>
                        {item.color && (
                          <span>• Color: <strong className="text-gray-700">{item.color}</strong></span>
                        )}
                      </div>

                      <p className="text-[13px] font-semibold text-gray-900 mt-1.5">
                        LKR {(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="inline-flex items-center border border-gray-200 bg-gray-50">
                        <button
                          onClick={() => updateQuantity(item.key, -1)}
                          className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-black cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.key, 1)}
                          className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-black cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-gray-200 bg-[#fafafa]">
              <div className="space-y-2 mb-4 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-medium">LKR {cartSubtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span className="text-gray-900 font-medium">
                    {cartSubtotal >= 25000 ? 'Free' : 'Calculated at checkout'}
                  </span>
                </div>
                <div className="flex justify-between text-[15px] font-semibold text-gray-900 pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span>LKR {cartSubtotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('checkout');
                }}
                className="w-full bg-black text-white hover:bg-neutral-800 py-3.5 px-4 text-xs font-medium uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
              >
                Checkout <ArrowRight className="w-4 h-4" />
              </button>
              <p className="text-[10px] text-center text-gray-400 mt-2.5">
                Taxes calculated at checkout • Secure 256-Bit SSL Encryption
              </p>
            </div>
          )}

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Exact Figma Specifications & Screenshot           */}
      {/* ========================================================================= */}
      <div 
        className="flex md:hidden fixed inset-0 z-50 bg-white flex-col justify-between w-full h-full overflow-hidden select-none animate-in fade-in duration-200"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        {/* TOP SECTION: width: 393, height: 96, border-bottom: 1px solid #E8E8E8, bg: #FFFFFF */}
        <div 
          className="w-full shrink-0 bg-white border-b border-[#E8E8E8] flex items-center justify-between px-3.5 sm:px-4"
          style={{ height: '96px', paddingTop: '42px' }}
        >
          {/* Your Cart: width: 70, height: 19, top: 61px, left: 20px, 16px Inter Regular, -2%, #000000 */}
          <h2 
            className="text-black font-normal m-0"
            style={{
              fontSize: '16px',
              lineHeight: '100%',
              letterSpacing: '-0.02em'
            }}
          >
            Your Cart
          </h2>

          {/* Close button: width: 16, height: 16, top: 63px, left: 357px */}
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="w-4 h-4 flex items-center justify-center text-black hover:opacity-60 cursor-pointer p-0 bg-transparent border-none"
            aria-label="Close cart"
          >
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 16 16" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
            >
              <path d="M12 4L4 12" stroke="#000000" strokeWidth="1.5" strokeLinecap="square" />
              <path d="M4 4L12 12" stroke="#000000" strokeWidth="1.5" strokeLinecap="square" />
            </svg>
          </button>
        </div>

        {/* MIDDLE SECTION: Item cards (top: 116px, padding top 20px from 96px header) */}
        <div className="flex-1 overflow-y-auto px-3.5 sm:px-4 pt-5 pb-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p 
                className="text-[16px] text-black font-normal m-0"
                style={{ letterSpacing: '-0.02em' }}
              >
                Your cart is empty
              </p>
              <p 
                className="text-[12px] text-[#777777] mt-1 m-0"
              >
                Discover our curated drops & timeless essentials.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('shop', 'All');
                }}
                className="mt-6 bg-black text-white px-6 py-2.5 text-[12px] font-normal tracking-wider uppercase hover:bg-neutral-800 transition-colors cursor-pointer border-none"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const itemTotal = item.price * item.quantity;
              const formattedItemPrice = `LKR ${itemTotal.toLocaleString()}.00`;
              const productCode = item.code || 'ANA-10033/T';
              const variantText = `${item.color || 'Black'} / ${item.size || 'M'}`;

              return (
                <div 
                  key={item.key} 
                  className="w-full flex"
                  style={{ height: '99px' }}
                >
                  {/* Image Card: width 75, height 99 */}
                  <div 
                    className="shrink-0 bg-[#ebe8e1] overflow-hidden"
                    style={{ width: '75px', height: '99px' }}
                  >
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  {/* Right Content: left 83px (75 + 8px gap) */}
                  <div className="flex-1 pl-2 flex flex-col justify-between h-[99px] relative min-w-0">
                    {/* Top: Title + Delete icon */}
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h3 
                          className="text-black font-normal truncate m-0 flex-1"
                          style={{
                            fontSize: '14px',
                            lineHeight: '100%',
                            letterSpacing: '-0.02em'
                          }}
                        >
                          {item.name}
                        </h3>

                        {/* Delete icon: width 16, height 16, top 1px, left 337px */}
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="w-4 h-4 text-black hover:opacity-60 cursor-pointer p-0 bg-transparent border-none shrink-0"
                          title="Remove item"
                          aria-label="Remove item"
                        >
                          <svg 
                            width="16" 
                            height="16" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="#000000" 
                            strokeWidth="1.5" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          >
                            <path d="M3 6h18" />
                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                            <line x1="10" y1="11" x2="10" y2="17" />
                            <line x1="14" y1="11" x2="14" y2="17" />
                          </svg>
                        </button>
                      </div>

                      {/* Product Code: width 132, height 12, 10px Inter Regular, -2%, #777777 */}
                      <p 
                        className="text-[#777777] font-normal m-0 mt-1 truncate"
                        style={{
                          fontSize: '10px',
                          lineHeight: '100%',
                          letterSpacing: '-0.02em'
                        }}
                      >
                        Product Code: {productCode}
                      </p>
                    </div>

                    {/* Stepper: -or+ button: width 67, height 22, border 0.5px solid #ECECEC, padding 3px 6px, gap 12px */}
                    <div 
                      className="inline-flex items-center justify-between border border-[#ECECEC] bg-white"
                      style={{
                        width: '67px',
                        height: '22px',
                        padding: '3px 6px'
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        className="text-black hover:opacity-60 cursor-pointer p-0 bg-transparent border-none flex items-center justify-center leading-none"
                        aria-label="Decrease quantity"
                      >
                        <span className="text-[12px] leading-none select-none font-normal">−</span>
                      </button>

                      <span 
                        className="text-black font-normal text-[12px] leading-none select-none"
                      >
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        className="text-black hover:opacity-60 cursor-pointer p-0 bg-transparent border-none flex items-center justify-center leading-none"
                        aria-label="Increase quantity"
                      >
                        <span className="text-[12px] leading-none select-none font-normal">+</span>
                      </button>
                    </div>

                    {/* Bottom: Black / M (left) + Price (right) */}
                    <div className="flex items-baseline justify-between">
                      {/* Variant: width 43, height 12, 10px Inter Regular, -2%, #000000 */}
                      <span 
                        className="text-black font-normal"
                        style={{
                          fontSize: '10px',
                          lineHeight: '100%',
                          letterSpacing: '-0.02em'
                        }}
                      >
                        {variantText}
                      </span>

                      {/* Price: width 76, height 15, 12px Inter Semi Bold 600, -2%, #000000 */}
                      <span 
                        className="text-black font-semibold"
                        style={{
                          fontSize: '12px',
                          lineHeight: '100%',
                          letterSpacing: '-0.02em'
                        }}
                      >
                        {formattedItemPrice}
                      </span>
                    </div>

                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* BOTTOM SECTION: Total + Checkout (when cart has items) + Copyright + Bottom bar */}
        <div className="w-full shrink-0 bg-white px-3.5 sm:px-4 pt-3 pb-3">
          {cart.length > 0 && (
            <>
              {/* Total row: width: 36/100, height: 19, 16px Inter Regular / Medium, -2%, #000000 */}
              <div className="flex items-center justify-between mb-4">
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
                <span 
                  className="text-black font-medium"
                  style={{
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '-0.02em'
                  }}
                >
                  LKR {cartSubtotal.toLocaleString()}.00
                </span>
              </div>

              {/* Checkout button: width: 353 (w-full max-w-[353px]), height: 46, gap: 8px, bg: #000000 */}
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigateTo('checkout');
                }}
                className="w-full h-[46px] bg-[#000000] text-white flex items-center justify-center gap-2 cursor-pointer hover:bg-neutral-800 active:scale-[0.99] transition-all border-none"
              >
                {/* Basket icon: width: 20, height: 20 */}
                <svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="#FFFFFF" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="m15 11-1 9" />
                  <path d="m19 11-4-7" />
                  <path d="M2 11h20" />
                  <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8c.9 0 1.8-.7 2-1.6l1.6-7.4" />
                  <path d="m4.5 15.5h15" />
                  <path d="m5 11 4-7" />
                  <path d="m9 11 1 9" />
                </svg>

                {/* Checkout text: width 71, height 19, 16px Inter Regular, -2%, #FFFFFF */}
                <span
                  style={{
                    fontSize: '16px',
                    fontWeight: 400,
                    lineHeight: '100%',
                    letterSpacing: '-0.02em',
                    color: '#FFFFFF'
                  }}
                >
                  Checkout
                </span>
              </button>
            </>
          )}

          {/* © 2026 Aleyna Clothing-show this in the bottom of the page */}
          <p 
            className="text-center text-[10px] text-[#777777] font-normal m-0 mt-4 mb-2"
          >
            © 2026 Aleyna Clothing
          </p>

          {/* Bottom indicator bar */}
          <div className="w-[134px] h-[5px] bg-black rounded-full mx-auto" />
        </div>

      </div>
    </>
  );
};

export default CartDrawer;
