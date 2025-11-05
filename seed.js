const mongoose = require('mongoose');
const Product = require('./models/Product');

require('dotenv').config();
mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://Suryatej:Suryatej%4017@cluster0.yoqjl7y.mongodb.net/shopping-cart?appName=Cluster0')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const sampleProducts = [
  {
    name: 'Laptop',
    price: 999.99,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop',
    description: 'High-performance laptop for work and gaming'
  },
  {
    name: 'Smartphone',
    price: 699.99,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop',
    description: 'Latest smartphone with advanced features'
  },
  {
    name: 'Headphones',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop',
    description: 'Wireless noise-cancelling headphones'
  }
];

async function seedDatabase() {
  try {
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();