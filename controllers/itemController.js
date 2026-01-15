const asyncHandler = require('express-async-handler');
const Item = require('../models/Item');

const createItem = asyncHandler(async (req, res) => {
  const { name, description, price, category, inStock, quantity } = req.body;

  const item = await Item.create({
    name,
    description,
    price,
    category,
    inStock,
    quantity
  });

  res.status(201).json({
    success: true,
    message: 'Item created successfully',
    data: item
  });
});

const getItems = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, category, search } = req.query;
  
  let query = {};
  
  if (category) {
    query.category = category;
  }
  
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } }
    ];
  }

  const items = await Item.find(query)
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .sort({ createdAt: -1 });

  const total = await Item.countDocuments(query);

  res.json({
    success: true,
    count: items.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    data: items
  });
});


const getItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (!item) {
    res.status(404);
    throw new Error('Item not found');
  }

  res.json({
    success: true,
    data: item
  });
});

const updateItem = asyncHandler(async (req, res) => {
  let item = await Item.findById(req.params.id);

  if (!item) {
    res.status(404);
    throw new Error('Item not found');
  }

  item = await Item.findByIdAndUpdate(
    req.params.id,
    req.body,
    {
      new: true,
      runValidators: true
    }
  );

  res.json({
    success: true,
    message: 'Item updated successfully',
    data: item
  });
});

const deleteItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (!item) {
    res.status(404);
    throw new Error('Item not found');
  }

  await item.deleteOne();

  res.json({
    success: true,
    message: 'Item deleted successfully',
    data: {}
  });
});

module.exports = {
  createItem,
  getItems,
  getItem,
  updateItem,
  deleteItem
};