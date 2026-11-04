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
    <div className="fixed inset-0 z-50 flex justify-end">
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
  );
};

export default CartDrawer;
