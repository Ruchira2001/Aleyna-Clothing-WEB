const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');

const User = require('../models/User');
const Category = require('../models/Category');
const Collection = require('../models/Collection');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Return = require('../models/Return');
const Cart = require('../models/Cart');

const {
  users,
  categories,
  collections,
  products,
  orders,
  returns
} = require('./seedData');

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('[Seeder] Connected to MongoDB...');

    // Clear existing data
    await User.deleteMany();
    await Category.deleteMany();
    await Collection.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    await Return.deleteMany();
    await Cart.deleteMany();
    console.log('[Seeder] Cleared old collections...');

    // Insert Users
    const createdUsers = await User.create(users);
    console.log(`[Seeder] Created ${createdUsers.length} users (Admin & Customer).`);

    // Insert Categories
    const createdCategories = await Category.create(categories);
    console.log(`[Seeder] Created ${createdCategories.length} categories.`);

    // Insert Collections
    const createdCollections = await Collection.create(collections);
    console.log(`[Seeder] Created ${createdCollections.length} collections.`);

    // Map Category and Collection references to Products
    const productsWithRefs = products.map(prod => {
      const matchCat = createdCategories.find(c => c.name.toUpperCase() === prod.category.toUpperCase());
      const matchCol = createdCollections.find(c => c.name.toUpperCase() === (prod.collectionName || '').toUpperCase());
      return {
        ...prod,
        categoryRef: matchCat ? matchCat._id : undefined,
        collectionRef: matchCol ? matchCol._id : undefined
      };
    });

    const createdProducts = await Product.create(productsWithRefs);
    console.log(`[Seeder] Created ${createdProducts.length} products.`);

    // Attach Customer User ID to Orders
    const customerUser = createdUsers.find(u => u.role === 'customer');
    const ordersWithUser = orders.map(ord => ({
      ...ord,
      user: customerUser ? customerUser._id : undefined
    }));

    const createdOrders = await Order.create(ordersWithUser);
    console.log(`[Seeder] Created ${createdOrders.length} orders.`);

    // Create Returns
    const returnsWithOrder = returns.map(ret => {
      const matchOrd = createdOrders.find(o => o.orderNumber === ret.orderId);
      return {
        ...ret,
        order: matchOrd ? matchOrd._id : undefined,
        user: customerUser ? customerUser._id : undefined
      };
    });

    const createdReturns = await Return.create(returnsWithOrder);
    console.log(`[Seeder] Created ${createdReturns.length} return claims.`);

    console.log('----------------------------------------------------');
    console.log('✅ DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('----------------------------------------------------');
    console.log('Admin Account:    admin@aleyna.com / adminpassword123');
    console.log('Customer Account: vinodchand@gmail.com / customerpassword123');
    console.log('----------------------------------------------------');
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder Error]: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000
    });
    console.log('[Seeder] Connected to MongoDB...');

    await User.deleteMany();
    await Category.deleteMany();
    await Collection.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    await Return.deleteMany();
    await Cart.deleteMany();

    console.log('💥 All database collections destroyed!');
    process.exit(0);
  } catch (error) {
    console.error(`[Seeder Destroy Error]: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}

