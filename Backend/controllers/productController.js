const Product = require('../models/Product');
const Category = require('../models/Category');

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
      processedColors = colors.map(c => typeof c === 'string' ? { name: c, hex: '#000000' } : c);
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

    let product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    if (req.body.price && typeof req.body.price === 'string') {
      req.body.price = parseFloat(req.body.price.replace(/[^0-9.]/g, ''));
    }

    product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('products:changed', { action: 'updated', product });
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
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('products:changed', { action: 'deleted', id });
      io.emit('dashboard:changed', { action: 'product_deleted' });
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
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

