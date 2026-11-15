const Cart = require('../models/Cart');

// Helper to get or create cart
const getOrCreateCart = async (req) => {
  const userId = req.user ? req.user.id : null;
  const guestSessionId = req.headers['x-guest-session-id'] || 'guest-session-default';

  let cart;
  if (userId) {
    cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = await Cart.create({ user: userId, items: [] });
    }
  } else {
    cart = await Cart.findOne({ guestSessionId });
    if (!cart) {
      cart = await Cart.create({ guestSessionId, items: [] });
    }
  }
  return cart;
};

// @desc    Get user/guest cart
// @route   GET /api/cart
// @access  Public
exports.getCart = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req);
    res.status(200).json({
      success: true,
      cart: cart.items,
      cartCount: cart.cartCount,
      cartSubtotal: cart.cartSubtotal
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add item to cart
// @route   POST /api/cart/add
// @access  Public
exports.addToCart = async (req, res, next) => {
  try {
    const { product, size = 'S', color, quantity = 1 } = req.body;

    if (!product || !product.id) {
      return res.status(400).json({
        success: false,
        message: 'Product information required'
      });
    }

    const selectedColor = color || (product.colors && product.colors[0]?.name) || 'Default';
    const itemKey = `${product.id}-${size}-${selectedColor}`;

    const cart = await getOrCreateCart(req);
    const existingIndex = cart.items.findIndex(item => item.key === itemKey);

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += quantity;
    } else {
      cart.items.push({
        key: itemKey,
        product: product.id.match(/^[0-9a-fA-F]{24}$/) ? product.id : undefined,
        name: product.name,
        code: product.code || '',
        category: product.category || '',
        price: product.price,
        formattedPrice: product.formattedPrice || `LKR ${product.price.toLocaleString('en-US')}`,
        image: Array.isArray(product.images) ? product.images[0] : (product.image || ''),
        size,
        color: selectedColor,
        quantity
      });
    }

    await cart.save();

    res.status(200).json({
      success: true,
      message: `Added "${product.name}" (${size}) to bag`,
      cart: cart.items,
      cartCount: cart.cartCount,
      cartSubtotal: cart.cartSubtotal
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update quantity of item in cart
// @route   PUT /api/cart/update
// @access  Public
exports.updateQuantity = async (req, res, next) => {
  try {
    const { key, delta } = req.body;

    const cart = await getOrCreateCart(req);
    const index = cart.items.findIndex(item => item.key === key);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }

    const newQty = cart.items[index].quantity + delta;
    if (newQty > 0) {
      cart.items[index].quantity = newQty;
    } else {
      cart.items.splice(index, 1);
    }

    await cart.save();

    res.status(200).json({
      success: true,
      cart: cart.items,
      cartCount: cart.cartCount,
      cartSubtotal: cart.cartSubtotal
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/remove/:key
// @access  Public
exports.removeFromCart = async (req, res, next) => {
  try {
    const { key } = req.params;

    const cart = await getOrCreateCart(req);
    cart.items = cart.items.filter(item => item.key !== key);

    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Item removed from your bag',
      cart: cart.items,
      cartCount: cart.cartCount,
      cartSubtotal: cart.cartSubtotal
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear entire cart
// @route   DELETE /api/cart/clear
// @access  Public
exports.clearCart = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req);
    cart.items = [];
    await cart.save();

    res.status(200).json({
      success: true,
      message: 'Cart cleared successfully',
      cart: [],
      cartCount: 0,
      cartSubtotal: 0
    });
  } catch (error) {
    next(error);
  }
};

