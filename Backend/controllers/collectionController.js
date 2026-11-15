const mongoose = require('mongoose');
const Collection = require('../models/Collection');

// @desc    Get all collections
// @route   GET /api/collections
// @access  Public
exports.getCollections = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const query = {};

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    if (status) {
      query.status = status;
    }

    const collections = await Collection.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: collections.length,
      collections
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get collection by ID or slug
// @route   GET /api/collections/:id
// @access  Public
exports.getCollectionById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let collection;

    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      collection = await Collection.findById(id);
    }

    if (!collection) {
      collection = await Collection.findOne({
        $or: [
          { slug: id.toLowerCase() },
          { name: new RegExp(`^${id}$`, 'i') }
        ]
      });
    }

    if (!collection) {
      return res.status(404).json({
        success: false,
        message: 'Collection not found'
      });
    }

    res.status(200).json({
      success: true,
      collection
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new collection
// @route   POST /api/collections
// @access  Private/Admin
exports.createCollection = async (req, res, next) => {
  try {
    const { name, collectionName, description, status, image } = req.body;
    const colName = name || collectionName;

    if (!colName) {
      return res.status(400).json({
        success: false,
        message: 'Please provide collection name'
      });
    }

    const existing = await Collection.findOne({ name: new RegExp(`^${colName}$`, 'i') });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Collection already exists'
      });
    }

    const collection = await Collection.create({
      name: colName,
      description: description || '',
      status: status || 'Active',
      image: image || ''
    });

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('collections:changed', { action: 'created', collection });
    }

    res.status(201).json({
      success: true,
      message: 'Collection created successfully',
      collection
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update collection
// @route   PUT /api/collections/:id
// @access  Private/Admin
exports.updateCollection = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };
    if (updateData.collectionName && !updateData.name) {
      updateData.name = updateData.collectionName;
    }
    const colName = updateData.name;

    let collection = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      collection = await Collection.findById(id);
    }
    if (!collection && colName) {
      collection = await Collection.findOne({ name: new RegExp(`^${colName}$`, 'i') });
    }

    if (!collection) {
      collection = await Collection.create({
        name: colName || `Collection ${id}`,
        description: updateData.description || '',
        status: updateData.status || 'Active',
        image: updateData.image || ''
      });
    } else {
      collection = await Collection.findByIdAndUpdate(collection._id, updateData, {
        new: true,
        runValidators: true
      });
    }

    const io = req.app.get('io');
    if (io) {
      io.emit('collections:changed', { action: 'updated', collection });
    }

    res.status(200).json({
      success: true,
      message: 'Collection updated successfully',
      collection
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete collection
// @route   DELETE /api/collections/:id
// @access  Private/Admin
exports.deleteCollection = async (req, res, next) => {
  try {
    const { id } = req.params;
    let collection = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      collection = await Collection.findByIdAndDelete(id);
    }
    if (!collection) {
      collection = await Collection.findOneAndDelete({ $or: [{ name: id }, { name: new RegExp(`^${id}$`, 'i') }] });
    }

    // Real-Time Socket Broadcast
    const io = req.app.get('io');
    if (io) {
      io.emit('collections:changed', { action: 'deleted', id });
    }

    res.status(200).json({
      success: true,
      message: 'Collection deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

