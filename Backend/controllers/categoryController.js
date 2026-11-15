const mongoose = require('mongoose');
const Category = require('../models/Category');

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
exports.getCategories = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const query = {};

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    if (status) {
      query.status = status;
    }

    const categories = await Category.find(query).sort({ displayOrder: 1, name: 1 });

    res.status(200).json({
      success: true,
      count: categories.length,
      categories
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get category by ID or slug
// @route   GET /api/categories/:id
// @access  Public
exports.getCategoryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let category;

    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      category = await Category.findById(id);
    }

    if (!category) {
      category = await Category.findOne({
        $or: [
          { slug: id.toLowerCase() },
          { name: new RegExp(`^${id}$`, 'i') }
        ]
      });
    }

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found'
      });
    }

    res.status(200).json({
      success: true,
      category
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new category
// @route   POST /api/categories
// @access  Private/Admin
exports.createCategory = async (req, res, next) => {
  try {
    const { categoryName, name, description, status, displayOrder, image } = req.body;
    const catName = categoryName || name;

    if (!catName) {
      return res.status(400).json({
        success: false,
        message: 'Please provide category name'
      });
    }

    const existing = await Category.findOne({ name: new RegExp(`^${catName}$`, 'i') });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Category already exists'
      });
    }

    const category = await Category.create({
      name: catName,
      description: description || '',
      status: status || 'Active',
      displayOrder: displayOrder || '01',
      image: image || ''
    });

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('categories:changed', { action: 'created', category });
    }

    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      category
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Private/Admin
exports.updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    if (updateData.categoryName && !updateData.name) {
      updateData.name = updateData.categoryName;
    }
    const catName = updateData.name;

    let category = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      category = await Category.findById(id);
    }
    if (!category && catName) {
      category = await Category.findOne({ name: new RegExp(`^${catName}$`, 'i') });
    }

    if (!category) {
      category = await Category.create({
        name: catName || `Category ${id}`,
        description: updateData.description || '',
        status: updateData.status || 'Active',
        displayOrder: updateData.displayOrder || '01',
        image: updateData.image || ''
      });
    } else {
      category = await Category.findByIdAndUpdate(category._id, updateData, {
        new: true,
        runValidators: true
      });
    }

    const io = req.app.get('io');
    if (io) {
      io.emit('categories:changed', { action: 'updated', category });
    }

    res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      category
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Private/Admin
exports.deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    let category = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      category = await Category.findByIdAndDelete(id);
    }
    if (!category) {
      category = await Category.findOneAndDelete({ $or: [{ name: id }, { name: new RegExp(`^${id}$`, 'i') }] });
    }

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('categories:changed', { action: 'deleted', id });
    }

    res.status(200).json({
      success: true,
      message: 'Category deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

