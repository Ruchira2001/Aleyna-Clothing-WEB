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
    console.log('[Seeder] Clearing old collections...');
    await User.deleteMany();
    await Category.deleteMany();
    await Collection.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    await Return.deleteMany();
    await Cart.deleteMany();

    const createdUsers = await User.create(users);
    console.log(`[Seeder] Created ${createdUsers.length} users.`);

    const createdCategories = await Category.create(categories);
    console.log(`[Seeder] Created ${createdCategories.length} categories.`);

    const createdCollections = await Collection.create(collections);
    console.log(`[Seeder] Created ${createdCollections.length} collections.`);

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

    const customerUser = createdUsers.find(u => u.role === 'customer');
    const ordersWithUser = orders.map(ord => ({
      ...ord,
      user: customerUser ? customerUser._id : undefined
    }));

    const createdOrders = await Order.create(ordersWithUser);
    console.log(`[Seeder] Created ${createdOrders.length} orders.`);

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

    console.log('✅ Seeding completed successfully!');
  } catch (error) {
    console.error(`[Seeder Error]: ${error.message}`);
    throw error;
  }
};

const autoSeedIfEmpty = async () => {
  try {
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      console.log('[Database] Database is empty. Running automatic initial seed...');
      await importData();
      console.log('[Database] Initial catalog and accounts populated successfully.');
    }
  } catch (err) {
    console.warn(`[Database Auto-Seed Notice]: ${err.message}`);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    await Category.deleteMany();
    await Collection.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    await Return.deleteMany();
    await Cart.deleteMany();

    console.log('💥 All database collections destroyed!');
  } catch (error) {
    console.error(`[Seeder Destroy Error]: ${error.message}`);
    throw error;
  }
};

// If run directly from CLI
if (require.main === module) {
  const path = require('path');
  require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

  mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
    .then(async () => {
      if (process.argv[2] === '-d') {
        await destroyData();
      } else {
        await importData();
      }
      process.exit(0);
    })
    .catch((err) => {
      console.error(`[Connection Error]: ${err.message}`);
      process.exit(1);
    });
}

module.exports = {
  importData,
  destroyData,
  autoSeedIfEmpty
};
