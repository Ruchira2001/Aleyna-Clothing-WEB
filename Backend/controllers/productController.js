const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');
const Collection = require('../models/Collection');

const colorHexMap = {
  'Black': '#0f0f0f',
  'Navy Blue': '#00058A',
  'Ivory White': '#fdfbf7',
  'Beige': '#d4b996',
  'White': '#ffffff',
  'Sage Green': '#879883',
  'Rose Pink': '#d4a5a5',
  'Brown': '#5a3d28',
  'Red': '#c53030',
  'Crimson Red': '#c53030',
  'Charcoal': '#333333'
};

const normalizeColor = (c) => {
  if (typeof c === 'string') {
    return { name: c, hex: colorHexMap[c] || '#000000' };
  }
  if (c && typeof c === 'object') {
    return {
      name: c.name || 'Black',
      hex: c.hex || colorHexMap[c.name] || '#000000'
    };
  }
  return { name: 'Black', hex: '#000000' };
};

// @desc    Get all products with filtering, search, sort & pagination
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res, next) => {
  try {
    const {
      category,
      collection,
      search,
      sort,
      status,
      page = 1,
      limit = 50
    } = req.query;

    const query = {};

    // Filter by Category
    if (category && category !== 'All' && category !== 'ALL') {
      query.category = { $regex: new RegExp(`^${category}$`, 'i') };
    }

    // Filter by Collection
    if (collection) {
      query.collectionName = { $regex: new RegExp(collection, 'i') };
    }

    // Filter by Status (Admin can specify; defaults to Published/Active for public unless specified)
    if (status) {
      query.status = status;
    }

    // Search query by title, code, category, or tags
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { code: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Sorting
    let sortOption = { createdAt: -1 };
    if (sort === 'a-z' || sort === 'name_asc') {
      sortOption = { name: 1 };
    } else if (sort === 'z-a' || sort === 'name_desc') {
      sortOption = { name: -1 };
    } else if (sort === 'price_asc') {
      sortOption = { price: 1 };
    } else if (sort === 'price_desc') {
      sortOption = { price: -1 };
    } else if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      products
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get bestseller products
// @route   GET /api/products/bestsellers
// @access  Public
exports.getBestsellers = async (req, res, next) => {
  try {
    const products = await Product.find({ isBestseller: true, status: { $in: ['Published', 'Active'] } })
      .limit(8);
    res.status(200).json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by ID or Code
// @route   GET /api/products/:id
// @access  Public
exports.getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let product;

    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(id);
    }

    if (!product) {
      product = await Product.findOne({
        $or: [
          { code: id },
          { name: new RegExp(`^${id}$`, 'i') }
        ]
      });
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private/Admin
exports.createProduct = async (req, res, next) => {
  try {
    const {
      title,
      name,
      code,
      productCode,
      description,
      category,
      collectionName,
      collection,
      price,
      cost,
      discount,
      status,
      inventory,
      images,
      sizes,
      colors,
      stockQuantities,
      material,
      weight,
      modelStats,
      modelInfo,
      delivery,
      careInstructions,
      care,
      shippingReturns,
      shipping,
      tags
    } = req.body;

    const productName = title || name;
    if (!productName || !price) {
      return res.status(400).json({
        success: false,
        message: 'Please provide product title/name and price'
      });
    }

    const assignedCode = code || productCode || `ALY-${Date.now().toString().slice(-4)}`;
    const parsedPrice = typeof price === 'string' ? parseFloat(price.replace(/[^0-9.]/g, '')) : price;

    let processedTags = [];
    if (typeof tags === 'string') {
      processedTags = tags.split(',').map(t => t.trim()).filter(Boolean);
    } else if (Array.isArray(tags)) {
      processedTags = tags;
    }

    let processedColors = [];
    if (Array.isArray(colors)) {
      processedColors = colors.map(normalizeColor);
    }

    const newProduct = await Product.create({
      name: productName,
      code: assignedCode,
      category: category || 'TOPS',
      collectionName: collection || collectionName || '207 Summer Mood',
      price: parsedPrice,
      cost: cost ? parseFloat(String(cost).replace(/[^0-9.]/g, '')) : 0,
      discount: discount ? parseFloat(String(discount).replace(/[^0-9.]/g, '')) : 0,
      status: status || 'Published',
      inventory: inventory ? (typeof inventory === 'number' ? inventory : parseInt(inventory, 10) || 12) : 12,
      images: Array.isArray(images) && images.length ? images : (req.body.image ? [req.body.image] : []),
      sizeChart: req.body.sizeChart || null,
      sizes: Array.isArray(sizes) && sizes.length ? sizes : ['S', 'M', 'L'],
      colors: processedColors,
      stockQuantities: stockQuantities || {},
      description: description || '',
      details: {
        productCode: assignedCode,
        material: material || '100% Premium Silk',
        weight: weight || '150g',
        modelInfo: modelStats || modelInfo || 'Model is 175cm wearing S',
        delivery: delivery || 'Rs.350'
      },
      care: careInstructions || care || 'Dry clean or gentle hand wash.',
      shipping: shippingReturns || shipping || '1 to 2 day delivery within Colombo. 3-5 days islandwide.',
      tags: processedTags
    });

    // Update Category product count
    if (category) {
      await Category.findOneAndUpdate(
        { name: new RegExp(`^${category}$`, 'i') },
        { $inc: { productCount: 1 } }
      );
    }

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('products:changed', { action: 'created', product: newProduct });
      io.emit('dashboard:changed', { action: 'product_created' });
    }

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product: newProduct
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    let product = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findById(id);
    }
    if (!product) {
      product = await Product.findOne({
        $or: [
          { code: id },
          { name: req.body.name || req.body.title || '' }
        ]
      });
    }

    const updateData = { ...req.body };
    if (updateData.title && !updateData.name) {
      updateData.name = updateData.title;
    }
    if (updateData.price !== undefined) {
      updateData.price = typeof updateData.price === 'string' 
        ? parseFloat(updateData.price.replace(/[^0-9.]/g, '')) || 0 
        : Number(updateData.price) || 0;
      updateData.formattedPrice = `Rs.${updateData.price}`;
    }
    if (updateData.inventory !== undefined) {
      updateData.inventory = typeof updateData.inventory === 'string'
        ? parseInt(updateData.inventory.replace(/[^0-9]/g, ''), 10) || 0
        : Number(updateData.inventory) || 0;
    }
    if (updateData.cost !== undefined && typeof updateData.cost === 'string') {
      updateData.cost = parseFloat(updateData.cost.replace(/[^0-9.]/g, '')) || 0;
    }
    if (updateData.discount !== undefined && typeof updateData.discount === 'string') {
      updateData.discount = parseFloat(updateData.discount.replace(/[^0-9.]/g, '')) || 0;
    }
    if (updateData.collection && !updateData.collectionName) {
      updateData.collectionName = updateData.collection;
    }
    if (Array.isArray(updateData.images) && updateData.images.length > 0) {
      // keep full images array (e.g. 3 images)
    } else if (updateData.image) {
      updateData.images = [updateData.image];
    }
    if (typeof updateData.tags === 'string') {
      updateData.tags = updateData.tags.split(',').map(t => t.trim()).filter(Boolean);
    }
    if (updateData.productCode) {
      updateData.code = updateData.productCode;
    }

    // Normalize colors to array of objects { name, hex } to prevent CastError
    if (Array.isArray(updateData.colors)) {
      updateData.colors = updateData.colors.map(normalizeColor);
    }

    // Try linking categoryRef and collectionRef if category or collectionName are provided
    if (updateData.category) {
      const catDoc = await Category.findOne({ name: new RegExp(`^${updateData.category}$`, 'i') });
      if (catDoc) updateData.categoryRef = catDoc._id;
    }
    if (updateData.collectionName) {
      const colDoc = await Collection.findOne({ name: new RegExp(`^${updateData.collectionName}$`, 'i') });
      if (colDoc) updateData.collectionRef = colDoc._id;
    }

    const existingDetails = product?.details 
      ? (typeof product.details.toObject === 'function' ? product.details.toObject() : product.details) 
      : {};

    updateData.details = {
      ...existingDetails,
      productCode: updateData.code || updateData.productCode || existingDetails.productCode || '',
      material: updateData.material !== undefined ? updateData.material : (existingDetails.material || '100% Cotton / Silk'),
      weight: updateData.weight !== undefined ? updateData.weight : (existingDetails.weight || '150g'),
      fit: updateData.fit !== undefined ? updateData.fit : (existingDetails.fit || 'Relaxed Tailored Fit'),
      modelInfo: (updateData.modelStats !== undefined ? updateData.modelStats : (updateData.modelInfo !== undefined ? updateData.modelInfo : (existingDetails.modelInfo || 'Our Model is 172 cm Tall and Wears size S'))),
      delivery: updateData.delivery !== undefined ? updateData.delivery : (existingDetails.delivery || 'Rs.350')
    };

    if (updateData.careInstructions) {
      updateData.care = updateData.careInstructions;
    }
    if (updateData.shippingReturns) {
      updateData.shipping = updateData.shippingReturns;
    }

    if (!product) {
      const productName = updateData.name || updateData.title || `Product ${id}`;
      product = await Product.create({
        name: productName,
        code: updateData.code || updateData.productCode || `ALY-${Date.now().toString().slice(-4)}`,
        category: updateData.category || 'Tops',
        categoryRef: updateData.categoryRef,
        collectionName: updateData.collectionName || updateData.collection || '207 Summer Mood',
        collectionRef: updateData.collectionRef,
        price: updateData.price || 6500,
        formattedPrice: updateData.formattedPrice || `Rs.${updateData.price || 6500}`,
        cost: updateData.cost || 0,
        discount: updateData.discount || 0,
        status: updateData.status || 'Active',
        inventory: updateData.inventory !== undefined ? updateData.inventory : 12,
        images: updateData.images || [],
        sizes: updateData.sizes || ['S', 'M', 'L'],
        colors: updateData.colors && updateData.colors.length ? updateData.colors : [{ name: 'Black', hex: '#000000' }],
        stockQuantities: updateData.stockQuantities || {},
        description: updateData.description || '',
        details: updateData.details || {},
        care: updateData.care || '',
        shipping: updateData.shipping || '',
        tags: updateData.tags || []
      });
    } else {
      if (updateData.stockQuantities !== undefined) {
        product.stockQuantities = updateData.stockQuantities;
        product.markModified('stockQuantities');
      }
      product.set(updateData);
      await product.save();
    }

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('products:changed', { action: 'updated', product });
      io.emit('dashboard:changed', { action: 'product_updated' });
    }

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete single product
// @route   DELETE /api/products/:id
// @access  Private/Admin
exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    let product = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findByIdAndDelete(id);
    }
    if (!product) {
      product = await Product.findOneAndDelete({ $or: [{ code: id }, { name: id }] });
    }

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('products:changed', { action: 'deleted', id });
      io.emit('dashboard:changed', { action: 'product_deleted' });
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      id
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Bulk delete products
// @route   POST /api/products/bulk-delete
// @access  Private/Admin
exports.bulkDeleteProducts = async (req, res, next) => {
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of product IDs to delete'
      });
    }

    await Product.deleteMany({ _id: { $in: ids } });

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('products:changed', { action: 'bulk_deleted', ids });
      io.emit('dashboard:changed', { action: 'products_deleted' });
    }

    res.status(200).json({
      success: true,
      message: `${ids.length} products deleted successfully`
    });
  } catch (error) {
    next(error);
  }
};

