import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Eye, X } from 'lucide-react';
import { AccountSidebar } from '../components/account/AccountSidebar';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { customerApi } from '../services/api';
import { getSocket } from '../services/socket';

const inter = "'Inter', sans-serif";

export const OrdersPage = () => {
  const { currentUser, navigateTo } = useCart();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [liveOrders, setLiveOrders] = useState([]);

  /* Sample orders matching Figma screenshots */
  const sampleOrders = [
    {
      id: '972120',
      date: 'Sept 26, 2026',
      itemsCount: 2,
      totalAmount: 'LKR 12,400',
      status: 'Processing',
      statusColor: '#96482A',
      images: [
        products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0],
        products.find((p) => p.id === 'prod-3')?.images[0] || products[1].images[0],
      ],
      items: [
        {
          name: 'Black Satin Lace-up Crop Top',
          size: 'M',
          color: 'Black',
          productId: 'AL11025',
          qty: 1,
          price: 'LKR 6500',
          image: products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0],
        },
        {
          name: 'Yellow Tie-Up Dress',
          size: 'M',
          color: 'Yellow',
          productId: 'AL11025',
          qty: 1,
          price: 'LKR 6500',
          image: products.find((p) => p.id === 'prod-7')?.images[0] || products[2].images[0],
        },
      ],
    },
    {
      id: '972119',
      date: 'Sept 26, 2026',
      itemsCount: 1,
      totalAmount: 'LKR 6,400',
      status: 'Shipping',
      statusColor: '#1E6091',
      images: [products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0]],
      items: [
        {
          name: 'Black Satin Lace-up Crop Top',
          size: 'M',
          color: 'Black',
          productId: 'AL11025',
          qty: 1,
          price: 'LKR 6500',
          image: products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0],
        },
      ],
    },
    {
      id: '972120',
      date: 'Sept 26, 2026',
      itemsCount: 2,
      totalAmount: 'LKR 12,400',
      status: 'Completed',
      statusColor: '#27AE60',
      images: [
        products.find((p) => p.id === 'prod-3')?.images[0] || products[1].images[0],
        products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0],
      ],
      items: [
        {
          name: 'Basic Fitted Tank Top',
          size: 'M',
          color: 'Brown',
          productId: 'AL11026',
          qty: 1,
          price: 'LKR 6500',
          image: products.find((p) => p.id === 'prod-3')?.images[0] || products[1].images[0],
        },
        {
          name: 'Black Satin Lace-up Crop Top',
          size: 'M',
          color: 'Black',
          productId: 'AL11025',
          qty: 1,
          price: 'LKR 5900',
          image: products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0],
        },
      ],
    },
    {
      id: '972120',
      date: 'Sept 26, 2026',
      itemsCount: 2,
      totalAmount: 'LKR 12,400',
      status: 'Completed',
      statusColor: '#27AE60',
      images: [
        products.find((p) => p.id === 'prod-3')?.images[0] || products[1].images[0],
        products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0],
      ],
      items: [
        {
          name: 'Basic Fitted Tank Top',
          size: 'M',
          color: 'Brown',
          productId: 'AL11026',
          qty: 1,
          price: 'LKR 6500',
          image: products.find((p) => p.id === 'prod-3')?.images[0] || products[1].images[0],
        },
        {
          name: 'Black Satin Lace-up Crop Top',
          size: 'M',
          color: 'Black',
          productId: 'AL11025',
          qty: 1,
          price: 'LKR 5900',
          image: products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0],
        },
      ],
    },
    {
      id: '972120',
      date: 'Sept 26, 2026',
      itemsCount: 2,
      totalAmount: 'LKR 12,400',
      status: 'Completed',
      statusColor: '#27AE60',
      images: [
        products.find((p) => p.id === 'prod-3')?.images[0] || products[1].images[0],
        products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0],
      ],
      items: [
        {
          name: 'Basic Fitted Tank Top',
          size: 'M',
          color: 'Brown',
          productId: 'AL11026',
          qty: 1,
          price: 'LKR 6500',
          image: products.find((p) => p.id === 'prod-3')?.images[0] || products[1].images[0],
        },
        {
          name: 'Black Satin Lace-up Crop Top',
          size: 'M',
          color: 'Black',
          productId: 'AL11025',
          qty: 1,
          price: 'LKR 5900',
          image: products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0],
        },
      ],
    },
    {
      id: '972120',
      date: 'Sept 26, 2026',
      itemsCount: 2,
      totalAmount: 'LKR 12,400',
      status: 'Completed',
      statusColor: '#27AE60',
      images: [
        products.find((p) => p.id === 'prod-3')?.images[0] || products[1].images[0],
        products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0],
      ],
      items: [
        {
          name: 'Basic Fitted Tank Top',
          size: 'M',
          color: 'Brown',
          productId: 'AL11026',
          qty: 1,
          price: 'LKR 6500',
          image: products.find((p) => p.id === 'prod-3')?.images[0] || products[1].images[0],
        },
        {
          name: 'Black Satin Lace-up Crop Top',
          size: 'M',
          color: 'Black',
          productId: 'AL11025',
          qty: 1,
          price: 'LKR 5900',
          image: products.find((p) => p.id === 'prod-8')?.images[1] || products[0].images[0],
        },
      ],
    },
  ];

  const selectedOrderRef = useRef(selectedOrder);
  selectedOrderRef.current = selectedOrder;

  const fetchOrders = useCallback(async () => {
    if (!currentUser?.email) {
      setLiveOrders([]);
      return;
    }
    try {
      const res = await customerApi.getMyOrders(currentUser.email);
      if (res && res.success && res.orders) {
        const mapped = res.orders.map((o) => {
          const resolveImg = (img) => {
            if (!img) return products[0].images[0];
            if (typeof img === 'string' && img.startsWith('/uploads')) return `http://localhost:5000${img}`;
            return img;
          };

          return {
            id: o.orderNumber,
            date: new Date(o.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            itemsCount: o.items ? o.items.reduce((s, i) => s + i.quantity, 0) : 1,
            totalAmount: `LKR ${o.totalAmount.toLocaleString('en-US')}`,
            status: o.status || 'Processing',
            statusColor: o.status === 'Completed' ? '#27AE60' : o.status === 'Shipped' ? '#1E9A4B' : o.status === 'Delivering' ? '#1E6091' : '#96482A',
            images: o.items && o.items.length ? o.items.map((i) => resolveImg(i.image)).filter(Boolean) : [products[0].images[0]],
            items: o.items ? o.items.map((i) => ({
              name: i.name,
              size: i.size || 'M',
              color: i.color || 'Black',
              productId: i.code || 'AL11025',
              qty: i.quantity || 1,
              price: `LKR ${i.price.toLocaleString('en-US')}`,
              image: resolveImg(i.image)
            })) : [],
            raw: o
          };
        });

        setLiveOrders(mapped);

        // If currently inspecting an order, keep its details in sync in real time
        if (selectedOrderRef.current) {
          const freshCurrent = mapped.find(o => o.id === selectedOrderRef.current.id);
          if (freshCurrent) {
            setSelectedOrder(freshCurrent);
          }
        }
      } else {
        setLiveOrders([]);
      }
    } catch (e) {
      console.warn('Real-time my orders fetch warning:', e);
      setLiveOrders([]);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchOrders();

    const socket = getSocket();
    const handleOrders = () => {
      console.log('⚡ [Customer Real-Time] orders:changed event received');
      fetchOrders();
    };

    socket.on('orders:changed', handleOrders);
    const interval = setInterval(fetchOrders, 5000);

    return () => {
      socket.off('orders:changed', handleOrders);
      clearInterval(interval);
    };
  }, [fetchOrders]);

  const ordersToDisplay = liveOrders;

  return (
    <div className="w-full bg-white select-none">
      {/* ========================================================================= */}
      {/* 1. DESKTOP VIEW (md: and above - exact desktop specs unchanged)            */}
      {/* ========================================================================= */}
      <div className="hidden md:block w-full min-h-screen pt-[120px] pb-24">
      <div className="w-full max-w-[1440px] mx-auto px-[40px]">
        <div className="w-full flex items-start">
          {/* Left Sidebar */}
          <AccountSidebar activeTab="orders" />

          {/* Right Content Area */}
          <main className="flex-1" style={{ paddingTop: '32px' }}>
            {!selectedOrder ? (
              /* ─── ORDERS GRID VIEW (Figma Image 2) ─── */
              <div className="flex flex-col" style={{ width: '1048px' }}>
                <h1
                  style={{
                    width: '92px',
                    height: '19px',
                    fontFamily: inter,
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '100%',
                    letterSpacing: '0%',
                    color: '#000000',
                    margin: 0,
                    marginBottom: '24px',
                  }}
                >
                  My Orders *
                </h1>

                {/* 2-column grid of orders: width: 512px, height: 157px, gap: 24px */}
                {ordersToDisplay.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center" style={{ width: '1048px' }}>
                    <p className="text-base text-black mb-2" style={{ fontFamily: inter }}>No orders placed yet</p>
                    <p className="text-xs text-neutral-500 mb-6" style={{ fontFamily: inter }}>
                      When you place an order, its details, tracking and history will appear here.
                    </p>
                    <button
                      onClick={() => navigateTo('shop')}
                      className="bg-black text-white px-8 py-3 text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-[24px]" style={{ width: '1048px' }}>
                    {ordersToDisplay.map((order, idx) => (
                    <div
                      key={`${order.id}-${idx}`}
                      className="bg-white flex flex-col justify-between hover:border-black transition-colors"
                      style={{
                        width: '512px',
                        height: '157px',
                        border: '1px solid #E1E1E1',
                        padding: '20px 24px',
                        boxSizing: 'border-box',
                      }}
                    >
                      {/* Order Header: Order # + Date + Eye Action */}
                      <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                        <div className="flex items-center gap-2">
                          <span
                            style={{
                              fontFamily: inter,
                              fontWeight: 400,
                              fontSize: '16px',
                              lineHeight: '100%',
                              letterSpacing: '0%',
                              color: '#000000',
                            }}
                          >
                            Order #{order.id}
                          </span>
                          <span
                            style={{
                              fontFamily: inter,
                              fontWeight: 400,
                              fontSize: '12px',
                              lineHeight: '100%',
                              letterSpacing: '0%',
                              color: '#777777',
                            }}
                          >
                            Ordered on {order.date}
                          </span>
                        </div>

                        {/* Eye icon button */}
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="flex items-center justify-center text-neutral-500 hover:text-black hover:border-black transition-colors cursor-pointer bg-white"
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '18px',
                            border: '1px solid #F2F2F2',
                            padding: 0,
                          }}
                          title="View Order Details"
                          aria-label={`View order ${order.id}`}
                        >
                          <Eye style={{ width: '16px', height: '16px' }} strokeWidth={1.5} />
                        </button>
                      </div>

                      {/* Order Body: Info & Item Thumbnails */}
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-8">
                          <div>
                            <span
                              className="block"
                              style={{
                                fontFamily: inter,
                                fontWeight: 400,
                                fontSize: '12px',
                                lineHeight: '100%',
                                letterSpacing: '0%',
                                color: '#777777',
                                height: '15px',
                              }}
                            >
                              Items:
                            </span>
                            <span
                              className="block"
                              style={{
                                fontFamily: inter,
                                fontWeight: 400,
                                fontSize: '14px',
                                lineHeight: '100%',
                                letterSpacing: '0%',
                                color: '#000000',
                                height: '17px',
                                marginTop: '4px',
                              }}
                            >
                              {order.itemsCount} items
                            </span>
                          </div>

                          <div>
                            <span
                              className="block"
                              style={{
                                fontFamily: inter,
                                fontWeight: 400,
                                fontSize: '12px',
                                lineHeight: '100%',
                                letterSpacing: '0%',
                                color: '#777777',
                                height: '15px',
                              }}
                            >
                              Total Amount:
                            </span>
                            <span
                              className="block"
                              style={{
                                fontFamily: inter,
                                fontWeight: 400,
                                fontSize: '14px',
                                lineHeight: '100%',
                                letterSpacing: '0%',
                                color: '#000000',
                                height: '17px',
                                marginTop: '4px',
                              }}
                            >
                              {order.totalAmount}
                            </span>
                          </div>

                          <div>
                            <span
                              className="block"
                              style={{
                                fontFamily: inter,
                                fontWeight: 400,
                                fontSize: '12px',
                                lineHeight: '100%',
                                letterSpacing: '0%',
                                color: '#777777',
                                height: '15px',
                              }}
                            >
                              Status:
                            </span>
                            <span
                              className="block"
                              style={{
                                fontFamily: inter,
                                fontWeight: 500,
                                fontSize: '14px',
                                lineHeight: '100%',
                                letterSpacing: '0%',
                                color: order.statusColor,
                                height: '17px',
                                marginTop: '4px',
                              }}
                            >
                              {order.status}
                            </span>
                          </div>
                        </div>

                        {/* Item thumbnail previews: width: 50, height: 68, border-radius: 2px */}
                        <div className="flex items-center gap-2 shrink-0">
                          {order.images.map((img, i) => (
                            <div
                              key={i}
                              className="overflow-hidden bg-neutral-100"
                              style={{
                                width: '50px',
                                height: '68px',
                                borderRadius: '2px',
                              }}
                            >
                              <img
                                src={img}
                                alt="Product"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            ) : (
              /* ─── ORDER DETAIL & STATUS VIEW (Figma Image 0 & Image 3) ─── */
              <div className="flex flex-col" style={{ width: '1048px' }}>
                {/* Header Row: Order Number & Date + Return Order & Exit buttons */}
                <div className="flex items-center justify-between mb-8" style={{ width: '1048px' }}>
                  <div>
                    <h1
                      style={{
                        width: '148px',
                        height: '19px',
                        fontFamily: inter,
                        fontWeight: 400,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        color: '#000000',
                        margin: 0,
                      }}
                    >
                      Order #{selectedOrder.id}
                    </h1>
                    <p
                      style={{
                        width: '148px',
                        height: '15px',
                        fontFamily: inter,
                        fontWeight: 400,
                        fontSize: '12px',
                        lineHeight: '100%',
                        letterSpacing: '0%',
                        color: '#777777',
                        margin: '6px 0 0 0',
                      }}
                    >
                      Ordered on {selectedOrder.date}
                    </p>
                  </div>

                  {/* Actions: Return Order + Exit buttons matching Image 0 & Image 3 */}
                  <div className="flex items-center gap-[12px]">
                    {/* Return Order button: active if Processing, disabled if Shipping */}
                    {selectedOrder.status === 'Processing' ? (
                      <button
                        type="button"
                        onClick={() => alert('Return request submitted for Order #' + selectedOrder.id)}
                        className="cursor-pointer flex items-center justify-center hover:bg-neutral-50 transition-colors"
                        style={{
                          width: '106px',
                          height: '38px',
                          padding: '10px 16px',
                          background: '#FFFFFF',
                          border: '1px solid #000000',
                          boxSizing: 'border-box',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: inter,
                            fontWeight: 400,
                            fontSize: '12px',
                            lineHeight: '100%',
                            letterSpacing: '0%',
                            color: '#000000',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Return Order
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="cursor-not-allowed flex items-center justify-center opacity-40"
                        style={{
                          width: '106px',
                          height: '38px',
                          padding: '10px 16px',
                          background: '#FFFFFF',
                          border: '1px solid #E1E1E1',
                          boxSizing: 'border-box',
                        }}
                        title="Return is only available once order is delivered"
                      >
                        <span
                          style={{
                            fontFamily: inter,
                            fontWeight: 400,
                            fontSize: '12px',
                            lineHeight: '100%',
                            letterSpacing: '0%',
                            color: '#777777',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          Return Order
                        </span>
                      </button>
                    )}

                    {/* Exit button */}
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(null)}
                      className="cursor-pointer flex items-center justify-center hover:bg-neutral-800 transition-colors"
                      style={{
                        width: '106px',
                        height: '38px',
                        padding: '10px 36px',
                        background: '#000000',
                        border: 'none',
                        boxSizing: 'border-box',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: inter,
                          fontWeight: 400,
                          fontSize: '12px',
                          lineHeight: '100%',
                          letterSpacing: '0%',
                          color: '#FFFFFF',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Exit
                      </span>
                    </button>
                  </div>
                </div>

                {/* 2-Column Details: Left Items (621px) & Shipping (621px), Right Status & Payment (379px) */}
                <div className="flex items-start justify-between" style={{ width: '1048px' }}>
                  {/* Left Column: width 621px */}
                  <div className="flex flex-col" style={{ width: '621px', flexShrink: 0 }}>
                    <h2
                      style={{
                        width: '621px',
                        height: '19px',
                        fontFamily: inter,
                        fontWeight: 500,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: '-0.05em',
                        color: '#000000',
                        margin: 0,
                        marginBottom: '16px',
                      }}
                    >
                      Ordered Items
                    </h2>

                    <div
                      className="bg-white divide-y divide-[#EBEBEB]"
                      style={{ width: '621px', border: '1px solid #EBEBEB' }}
                    >
                      {selectedOrder.items.map((it, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between"
                          style={{ padding: '16px 20px', minHeight: '90px' }}
                        >
                          <div className="flex items-center gap-4">
                            <div
                              className="overflow-hidden bg-neutral-100 shrink-0"
                              style={{
                                width: '56px',
                                height: '68px',
                                borderRadius: '4px',
                              }}
                            >
                              <img
                                src={it.image}
                                alt={it.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex flex-col justify-center">
                              <h4
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 500,
                                  fontSize: '16px',
                                  lineHeight: '100%',
                                  letterSpacing: '-0.05em',
                                  color: '#000000',
                                  margin: 0,
                                }}
                              >
                                {it.name}
                              </h4>
                              <p
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 400,
                                  fontSize: '12px',
                                  lineHeight: '100%',
                                  letterSpacing: '-0.05em',
                                  color: '#7F7E83',
                                  margin: '6px 0 0 0',
                                }}
                              >
                                Size: {it.size} / Color: {it.color}
                              </p>
                              <p
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 400,
                                  fontSize: '12px',
                                  lineHeight: '100%',
                                  letterSpacing: '-0.05em',
                                  color: '#7F7E83',
                                  margin: '4px 0 0 0',
                                }}
                              >
                                Product ID: {it.productId}
                              </p>
                            </div>
                          </div>

                          <div
                            style={{
                              width: '32px',
                              height: '17px',
                              fontFamily: inter,
                              fontWeight: 500,
                              fontSize: '14px',
                              lineHeight: '100%',
                              letterSpacing: '-0.05em',
                              color: '#7F7E83',
                              textAlign: 'center',
                            }}
                          >
                            Qty {it.qty}
                          </div>

                          <div
                            style={{
                              width: '61px',
                              height: '17px',
                              fontFamily: inter,
                              fontWeight: 500,
                              fontSize: '14px',
                              lineHeight: '100%',
                              letterSpacing: '-0.05em',
                              textAlign: 'right',
                              color: '#000000',
                            }}
                          >
                            {it.price}
                          </div>
                        </div>
                      ))}
                    </div>

                    <h2
                      style={{
                        width: '621px',
                        height: '19px',
                        fontFamily: inter,
                        fontWeight: 500,
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: '-0.05em',
                        color: '#000000',
                        margin: '32px 0 16px 0',
                      }}
                    >
                      Shipping Details
                    </h2>

                    <div
                      className="bg-white flex flex-col gap-6"
                      style={{
                        width: '621px',
                        border: '1px solid #EBEBEB',
                        padding: '24px',
                      }}
                    >
                      <div>
                        <h4
                          style={{
                            width: '319px',
                            height: '19px',
                            fontFamily: inter,
                            fontWeight: 500,
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: '-0.05em',
                            color: '#7F7E83',
                            margin: 0,
                          }}
                        >
                          Shipping Address
                        </h4>
                        <p
                          style={{
                            width: '319px',
                            height: '19px',
                            fontFamily: inter,
                            fontWeight: 500,
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: '-0.05em',
                            color: '#000000',
                            margin: '8px 0 0 0',
                          }}
                        >
                          Vinod Canda
                        </p>
                        <p
                          style={{
                            width: '319px',
                            height: '20px',
                            fontFamily: inter,
                            fontWeight: 400,
                            fontSize: '14px',
                            lineHeight: '20px',
                            letterSpacing: '-0.05em',
                            color: '#7F7E83',
                            margin: '4px 0 0 0',
                          }}
                        >
                          40, Alfard House Gardens, Colombo 00020, Sri Lanka
                        </p>
                        <p
                          style={{
                            fontFamily: inter,
                            fontWeight: 400,
                            fontSize: '14px',
                            lineHeight: '20px',
                            letterSpacing: '-0.05em',
                            color: '#7F7E83',
                            margin: '2px 0 0 0',
                          }}
                        >
                          +94 70 222 4444
                        </p>
                      </div>

                      <div className="border-t border-neutral-100 pt-6">
                        <h4
                          style={{
                            width: '319px',
                            height: '19px',
                            fontFamily: inter,
                            fontWeight: 500,
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: '-0.05em',
                            color: '#7F7E83',
                            margin: 0,
                          }}
                        >
                          Billing Address
                        </h4>
                        <p
                          style={{
                            width: '319px',
                            height: '19px',
                            fontFamily: inter,
                            fontWeight: 500,
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: '-0.05em',
                            color: '#000000',
                            margin: '8px 0 0 0',
                          }}
                        >
                          Vinod Canda
                        </p>
                        <p
                          style={{
                            width: '319px',
                            height: '20px',
                            fontFamily: inter,
                            fontWeight: 400,
                            fontSize: '14px',
                            lineHeight: '20px',
                            letterSpacing: '-0.05em',
                            color: '#7F7E83',
                            margin: '4px 0 0 0',
                          }}
                        >
                          40, Alfard House Gardens, Colombo 00020, Sri Lanka
                        </p>
                        <p
                          style={{
                            fontFamily: inter,
                            fontWeight: 400,
                            fontSize: '14px',
                            lineHeight: '20px',
                            letterSpacing: '-0.05em',
                            color: '#7F7E83',
                            margin: '2px 0 0 0',
                          }}
                        >
                          +94 70 222 4444
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Order Status Card & Payment Summary Card (379px) */}
                  <div className="flex flex-col gap-6" style={{ width: '379px', flexShrink: 0 }}>
                    {/* Order Status Card */}
                    <div
                      className="bg-white flex flex-col"
                      style={{ border: '1px solid #EBEBEB', padding: '24px' }}
                    >
                      <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                        <h3
                          style={{
                            width: '89px',
                            height: '19px',
                            fontFamily: inter,
                            fontWeight: 500,
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: '-0.05em',
                            color: '#000000',
                            margin: 0,
                          }}
                        >
                          Order Status
                        </h3>
                        <span
                          style={{
                            height: '17px',
                            fontFamily: inter,
                            fontWeight: 600,
                            fontSize: '14px',
                            lineHeight: '100%',
                            letterSpacing: '0%',
                            color: selectedOrder.statusColor,
                            textAlign: 'right',
                          }}
                        >
                          {selectedOrder.status}
                        </span>
                      </div>

                      {/* Stepper Timeline */}
                      <div className="flex flex-col relative pl-6 pt-6 pb-2">
                        {/* Connecting Line */}
                        {selectedOrder.status === 'Shipping' ? (
                          <>
                            <div
                              className="absolute w-[1.5px] bg-black"
                              style={{ left: '7px', top: '12px', height: '188px' }}
                            />
                            <div
                              className="absolute w-[1.5px] bg-[#D9D9D9]"
                              style={{ left: '7px', top: '200px', height: '62px' }}
                            />
                          </>
                        ) : selectedOrder.status === 'Completed' ? (
                          <div
                            className="absolute w-[1.5px] bg-black"
                            style={{ left: '7px', top: '12px', height: '250px' }}
                          />
                        ) : (
                          <>
                            <div
                              className="absolute w-[1.5px] bg-black"
                              style={{ left: '7px', top: '12px', height: '125px' }}
                            />
                            <div
                              className="absolute w-[1.5px] bg-[#D9D9D9]"
                              style={{ left: '7px', top: '137px', height: '125px' }}
                            />
                          </>
                        )}

                        {/* Step 1: Order Placed */}
                        <div className="relative flex items-start gap-4 mb-7">
                          <div
                            className="absolute -left-[24px] top-1 rounded-full bg-black shrink-0"
                            style={{ width: '14px', height: '14px' }}
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 500,
                                  fontSize: '16px',
                                  lineHeight: '100%',
                                  letterSpacing: '-0.05em',
                                  color: '#000000',
                                }}
                              >
                                Order Placed
                              </span>
                              <span
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 400,
                                  fontSize: '12px',
                                  color: '#7F7E83',
                                }}
                              >
                                Sep 26, 5:30 PM
                              </span>
                            </div>
                            <p
                              style={{
                                fontFamily: inter,
                                fontWeight: 400,
                                fontSize: '12px',
                                lineHeight: '100%',
                                letterSpacing: '-0.05em',
                                color: '#7F7E83',
                                margin: '4px 0 0 0',
                              }}
                            >
                              Successfully Submitted by customer
                            </p>
                          </div>
                        </div>

                        {/* Step 2: Payment Confirmed */}
                        <div className="relative flex items-start gap-4 mb-7">
                          <div
                            className="absolute -left-[24px] top-1 rounded-full bg-black shrink-0"
                            style={{ width: '14px', height: '14px' }}
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 500,
                                  fontSize: '16px',
                                  lineHeight: '100%',
                                  letterSpacing: '-0.05em',
                                  color: '#000000',
                                }}
                              >
                                Payment Confirmed
                              </span>
                              <span
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 400,
                                  fontSize: '12px',
                                  color: '#7F7E83',
                                }}
                              >
                                Sep 26, 5:30 PM
                              </span>
                            </div>
                            <p
                              style={{
                                fontFamily: inter,
                                fontWeight: 400,
                                fontSize: '12px',
                                lineHeight: '100%',
                                letterSpacing: '-0.05em',
                                color: '#7F7E83',
                                margin: '4px 0 0 0',
                              }}
                            >
                              Visa gateway authorisation approved
                            </p>
                          </div>
                        </div>

                        {/* Step 3: Processing */}
                        <div className="relative flex items-start gap-4 mb-7">
                          {selectedOrder.status === 'Shipping' || selectedOrder.status === 'Completed' ? (
                            <div
                              className="absolute -left-[24px] top-1 rounded-full bg-black shrink-0"
                              style={{ width: '14px', height: '14px' }}
                            />
                          ) : (
                            <div
                              className="absolute -left-[24px] top-1 rounded-full bg-white shrink-0"
                              style={{
                                width: '14px',
                                height: '14px',
                                border: '2px solid #000000',
                              }}
                            />
                          )}
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 500,
                                  fontSize: '16px',
                                  lineHeight: '100%',
                                  letterSpacing: '-0.05em',
                                  color: '#000000',
                                }}
                              >
                                Processing
                              </span>
                              <span
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 400,
                                  fontSize: '12px',
                                  color:
                                    selectedOrder.status === 'Shipping' || selectedOrder.status === 'Completed'
                                      ? '#7F7E83'
                                      : '#000000',
                                }}
                              >
                                {selectedOrder.status === 'Shipping' || selectedOrder.status === 'Completed'
                                  ? 'Sep 30, 5:30 PM'
                                  : 'Current'}
                              </span>
                            </div>
                            <p
                              style={{
                                fontFamily: inter,
                                fontWeight: 400,
                                fontSize: '12px',
                                lineHeight: '100%',
                                letterSpacing: '-0.05em',
                                color: '#7F7E83',
                                margin: '4px 0 0 0',
                              }}
                            >
                              Awaiting quality check and packing
                            </p>
                          </div>
                        </div>

                        {/* Step 4: Shipped */}
                        <div className="relative flex items-start gap-4 mb-7">
                          {selectedOrder.status === 'Completed' ? (
                            <div
                              className="absolute -left-[24px] top-1 rounded-full bg-black shrink-0"
                              style={{ width: '14px', height: '14px' }}
                            />
                          ) : selectedOrder.status === 'Shipping' ? (
                            <div
                              className="absolute -left-[24px] top-1 rounded-full bg-white shrink-0"
                              style={{
                                width: '14px',
                                height: '14px',
                                border: '2px solid #000000',
                              }}
                            />
                          ) : (
                            <div
                              className="absolute -left-[24px] top-1 rounded-full bg-white shrink-0"
                              style={{
                                width: '14px',
                                height: '14px',
                                border: '2px solid #D9D9D9',
                              }}
                            />
                          )}
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 500,
                                  fontSize: '16px',
                                  lineHeight: '100%',
                                  letterSpacing: '-0.05em',
                                  color:
                                    selectedOrder.status === 'Completed' || selectedOrder.status === 'Shipping'
                                      ? '#000000'
                                      : '#C4C4C4',
                                }}
                              >
                                Shipped
                              </span>
                              <span
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 400,
                                  fontSize: '12px',
                                  color:
                                    selectedOrder.status === 'Completed'
                                      ? '#7F7E83'
                                      : selectedOrder.status === 'Shipping'
                                      ? '#000000'
                                      : '#C4C4C4',
                                }}
                              >
                                {selectedOrder.status === 'Completed'
                                  ? 'Oct 2, 10:00 AM'
                                  : selectedOrder.status === 'Shipping'
                                  ? 'Current'
                                  : 'Upcoming'}
                              </span>
                            </div>
                            <p
                              style={{
                                fontFamily: inter,
                                fontWeight: 400,
                                fontSize: '12px',
                                lineHeight: '100%',
                                letterSpacing: '-0.05em',
                                color:
                                  selectedOrder.status === 'Completed' || selectedOrder.status === 'Shipping'
                                    ? '#7F7E83'
                                    : '#C4C4C4',
                                margin: '4px 0 0 0',
                              }}
                            >
                              Awaiting quality check and packing
                            </p>
                          </div>
                        </div>

                        {/* Step 5: Delivery */}
                        <div className="relative flex items-start gap-4">
                          {selectedOrder.status === 'Completed' ? (
                            <div
                              className="absolute -left-[24px] top-1 rounded-full bg-black shrink-0"
                              style={{ width: '14px', height: '14px' }}
                            />
                          ) : (
                            <div
                              className="absolute -left-[24px] top-1 rounded-full bg-white shrink-0"
                              style={{
                                width: '14px',
                                height: '14px',
                                border: '2px solid #D9D9D9',
                              }}
                            />
                          )}
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 500,
                                  fontSize: '16px',
                                  lineHeight: '100%',
                                  letterSpacing: '-0.05em',
                                  color: selectedOrder.status === 'Completed' ? '#000000' : '#C4C4C4',
                                }}
                              >
                                Delivery
                              </span>
                              <span
                                style={{
                                  fontFamily: inter,
                                  fontWeight: 400,
                                  fontSize: '12px',
                                  color: selectedOrder.status === 'Completed' ? '#7F7E83' : '#C4C4C4',
                                }}
                              >
                                {selectedOrder.status === 'Completed' ? 'Oct 4, 2:00 PM' : 'Upcoming'}
                              </span>
                            </div>
                            <p
                              style={{
                                fontFamily: inter,
                                fontWeight: 400,
                                fontSize: '12px',
                                lineHeight: '100%',
                                letterSpacing: '-0.05em',
                                color: selectedOrder.status === 'Completed' ? '#7F7E83' : '#C4C4C4',
                                margin: '4px 0 0 0',
                              }}
                            >
                              Awaiting quality check and packing
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Payment Summary Card */}
                    <div
                      className="bg-white flex flex-col"
                      style={{ border: '1px solid #EBEBEB', padding: '24px' }}
                    >
                      <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                        <h3
                          style={{
                            fontFamily: inter,
                            fontWeight: 500,
                            fontSize: '16px',
                            lineHeight: '100%',
                            letterSpacing: '-0.05em',
                            color: '#000000',
                            margin: 0,
                          }}
                        >
                          Payment Summary
                        </h3>
                        <span
                          style={{
                            fontFamily: inter,
                            fontWeight: 600,
                            fontSize: '14px',
                            lineHeight: '100%',
                            letterSpacing: '0%',
                            color: '#27AE60',
                          }}
                        >
                          Paid
                        </span>
                      </div>

                      <div className="flex flex-col gap-2 pt-4">
                        <div className="flex items-center justify-between text-[13px]">
                          <span style={{ color: '#777777', fontFamily: inter }}>Subtotal</span>
                          <span style={{ color: '#000000', fontFamily: inter }}>LKR 13 000</span>
                        </div>

                        <div className="flex items-center justify-between text-[13px]">
                          <span style={{ color: '#777777', fontFamily: inter }}>Shipping</span>
                          <span style={{ color: '#000000', fontFamily: inter }}>LKR 300</span>
                        </div>

                        <div className="border-t border-neutral-100 my-2" />

                        <div className="flex items-center justify-between text-[15px] font-medium">
                          <span style={{ color: '#000000', fontFamily: inter }}>Total Paid</span>
                          <span style={{ color: '#000000', fontFamily: inter }}>LKR 13 350</span>
                        </div>

                        <span
                          style={{
                            fontFamily: inter,
                            fontSize: '12px',
                            color: '#7F7E83',
                            marginTop: '4px',
                          }}
                        >
                          Visa Ending in 4301
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MOBILE VIEW (< md) - Screenshot 4                                     */}
      {/* ========================================================================= */}
      <div 
        className="block md:hidden w-full min-h-screen bg-white select-none flex flex-col justify-between"
        style={{ fontFamily: inter }}
      >
        <div>
          {/* Top Header */}
          <div className="w-full h-[56px] border-b border-[#ECECEC] px-5 flex items-center justify-between">
            <span className="text-[16px] text-black font-normal" style={{ letterSpacing: '-0.02em' }}>
              My Orders
            </span>
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="p-1 cursor-pointer bg-transparent border-none text-black flex items-center justify-center hover:opacity-70 transition-opacity"
              aria-label="Close"
            >
              <X className="w-4 h-4 text-black stroke-[1.5]" />
            </button>
          </div>

          {/* Orders List Container */}
          <div className="w-full px-4 pt-4 pb-28 flex flex-col gap-3">
            {(ordersToDisplay.length > 0 ? ordersToDisplay : sampleOrders).map((order, idx) => (
              <div
                key={`${order.id}-${idx}`}
                className="w-full border border-[#ECECEC] bg-white p-3.5 flex flex-col"
              >
                {/* Header row of card */}
                <div className="flex items-start justify-between pb-2 border-b border-[#ECECEC]">
                  <div className="flex flex-col">
                    <span className="text-[12px] font-normal text-black" style={{ letterSpacing: '-0.02em' }}>
                      Order #{order.id}
                    </span>
                    <span className="text-[10px] font-normal text-[#777777] mt-0.5" style={{ letterSpacing: '-0.02em' }}>
                      {order.date || 'Sept 26, 2026'}
                    </span>
                  </div>

                  <span
                    className="text-[12px] font-normal"
                    style={{
                      color: order.status === 'Completed' ? '#27AE60' : order.status === 'Shipping' ? '#1E6091' : '#96482A',
                      letterSpacing: '-0.02em'
                    }}
                  >
                    {order.status || 'Processing'}
                  </span>
                </div>

                {/* Lower row of card: Thumbnails (Left) | Price (Right) */}
                <div className="flex items-center justify-between pt-3">
                  {/* Thumbnails */}
                  <div className="flex items-center gap-2">
                    {order.images && order.images.length > 0 ? (
                      order.images.slice(0, 3).map((img, imgIdx) => (
                        <div
                          key={imgIdx}
                          className="w-[48px] h-[58px] bg-[#F5F5F5] overflow-hidden shrink-0"
                        >
                          <img
                            src={img}
                            alt=""
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      ))
                    ) : (
                      <div className="w-[48px] h-[58px] bg-[#F5F5F5]" />
                    )}
                  </div>

                  {/* Price */}
                  <span className="text-[12px] font-medium text-black" style={{ letterSpacing: '-0.02em' }}>
                    {order.totalAmount || 'LKR 12,500.00'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom copyright & indicator bar */}
        <div className="w-full px-5 pb-4 text-center mt-6">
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
          <div className="w-[134px] h-[5px] bg-black rounded-full mx-auto mt-1" />
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;

