const express = require('express');
const Cart = require('../models/Cart');
const router = express.Router();

// GET cart items
router.get('/', async (req, res) => {
  try {
    const cartItems = await Cart.find();
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST add to cart
router.post('/', async (req, res) => {
  try {
    const existingItem = await Cart.findOne({ productId: req.body.productId });
    
    if (existingItem) {
      existingItem.quantity += 1;
      const updatedItem = await existingItem.save();
      res.json(updatedItem);
    } else {
      const cartItem = new Cart(req.body);
      const savedItem = await cartItem.save();
      res.status(201).json(savedItem);
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE cart item
router.delete('/:id', async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;