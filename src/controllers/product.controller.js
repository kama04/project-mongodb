const { getDB } = require('../config/db');
const { Product } = require('../models/products.model');

const createProductController = async (req, res) => {
  try {
    const { name, price, description } = req.body;

    if (!name || price === undefined || !description) {
      return res.status(400).json({
        message: 'Name, price and description are required.',
      });
    }

    const db = getDB();
    const newProduct = Product({
      name,
      price: Number(price),
      description,
    });

    const result = await db.collection('products').insertOne(newProduct);

    return res.status(201).json({
      message: 'Product created successfully.',
      insertedId: result.insertedId,
      product: newProduct,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to create product.',
      error: error.message,
    });
  }
};

const createProductsController = async (req, res) => {
  try {
    const db = getDB();

    const newProducts = [
      {
        name: 'Book',
        price: 40,
        description: 'A fascinating novel about adventure and discovery.',
        createdAt: new Date(),
      },
      {
        name: 'Guide to Web Development',
        price: 50,
        description: 'A comprehensive guide to web development.',
        createdAt: new Date(),
      },
      {
        name: 'Software Engineering Handbook',
        price: 33,
        description: 'A practical handbook for software engineers.',
        createdAt: new Date(),
      },
      {
        name: 'Advanced Web Development',
        price: 15,
        description: 'A detailed guide to advanced web development.',
        createdAt: new Date(),
      },
    ];

    const result = await db.collection('products').insertMany(newProducts);

    return res.status(201).json({
      message: 'Products created successfully.',
      insertedIds: result.insertedIds,
      products: newProducts,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to create products.',
      error: error.message,
    });
  }
};

const updateProductController = async (req, res) => {
  try {
    const db = getDB();
    const { name } = req.params;
    const { price, description } = req.body;

    if (!name || price === undefined || !description) {
      return res.status(400).json({
        message: 'Name, price and description are required.',
      });
    }

    const query = { name };
    const update = {
      $set: {
        price: Number(price),
        description,
      },
    };

    const result = await db.collection('products').updateOne(query, update);

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: 'Product not found.',
      });
    }

    const updatedProduct = await db.collection('products').findOne({ name });

    return res.status(200).json({
      message: 'Product updated successfully.',
      product: updatedProduct,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to update product.',
      error: error.message,
    });
  }
};

const updateProductsController = async (req, res) => {
  try {
    const db = getDB();
    const { price } = req.body;

    if (price === undefined) {
      return res.status(400).json({
        message: 'New price is required.',
      });
    }

    const query = { price: { $lt: 30 } };
    const update = {
      $set: {
        price: Number(price),
      },
    };

    const result = await db.collection('products').updateMany(query, update);

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: 'Products not found.',
      });
    }

    const updatedProducts = await db
      .collection('products')
      .find({ price: Number(price) })
      .toArray();

    return res.status(200).json({
      message: 'Products updated successfully.',
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount,
      products: updatedProducts,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to update products.',
      error: error.message,
    });
  }
};

const replaceProductController = async (req, res) => {
  try {
    const db = getDB();
    const { name, price, description } = req.body;

    if (!name || price === undefined || !description) {
      return res.status(400).json({
        message: 'Name, price and description are required.',
      });
    }

    const query = { name: req.params.name };
    const replacement = {
      name,
      price: Number(price),
      description,
      createdAt: new Date(),
    };

    const result = await db.collection('products').replaceOne(query, replacement);

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: 'Product not found.',
      });
    }

    const replacedProduct = await db.collection('products').findOne({ name });

    return res.status(200).json({
      message: 'Product replaced successfully.',
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount,
      product: replacedProduct,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to replace product.',
      error: error.message,
    });
  }
};

const deleteProductController = async (req, res) => {
  try {
    const db = getDB();
    const query = { name: req.params.name };

    const result = await db.collection('products').deleteOne(query);

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: 'Product not found.',
      });
    }

    return res.status(200).json({
      message: 'Product deleted successfully.',
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to delete product.',
      error: error.message,
    });
  }
};

const deleteProductsController = async (req, res) => {
  try {
    const db = getDB();
    const query = { price: { $lt: 30 } };

    const result = await db.collection('products').deleteMany(query);

    if (result.deletedCount === 0) {
      return res.status(404).json({
        message: 'Products not found.',
      });
    }

    return res.status(200).json({
      message: 'Products deleted successfully.',
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to delete products.',
      error: error.message,
    });
  }
};

const findProductsController = async (req, res) => {
  try {
    const db = getDB();
    const query = { price: { $gt: 40 } };

    const result = await db.collection('products').find(query).toArray();

    if (result.length === 0) {
      return res.status(404).json({
        message: 'Products not found.',
      });
    }

    return res.status(200).json({
      message: 'Products found successfully.',
      products: result,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to find products.',
      error: error.message,
    });
  }
};

const findProductsByPriceRange = async (req, res) => {
  try {
    const db = getDB();
    const minPrice = parseFloat(req.query.minPrice);
    const maxPrice = parseFloat(req.query.maxPrice);

    if (isNaN(minPrice) || isNaN(maxPrice)) {
      return res.status(400).json({
        message: 'minPrice and maxPrice must be valid numbers.',
      });
    }

    const query = {
      price: {
        $gte: minPrice,
        $lte: maxPrice,
      },
    };

    const projection = { name: 1, price: 1, _id: 0 };

    const result = await db
      .collection('products')
      .find(query, { projection })
      .toArray();

    if (result.length === 0) {
      return res.status(404).json({
        message: 'Products not found.',
      });
    }

    return res.status(200).json({
      message: 'Products found successfully.',
      products: result,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to find products.',
      error: error.message,
    });
  }
};
const streamProductsWithCursor = async (req, res) => {
  try {
    const db = getDB();
    const minPrice = Number(req.query.minPrice ?? 0);
    const limit = Number(req.query.limit ?? 50);

    const query = { price: { $gte: minPrice } };
    const projection = { name: 1, price: 1, description: 1, createdAt: 1 };

    const cursor = db
      .collection('products')
      .find(query, { projection })
      .sort({ price: -1 })
      .limit(limit);

    const products = [];

    for await (const doc of cursor) {
      products.push(doc);
    }

    return res.status(200).json({
      message: 'Products retrieved with cursor successfully.',
      strategy: 'cursor',
      filters: { minPrice, limit },
      count: products.length,
      products,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to retrieve products with cursor.',
      error: error.message,
    });
  }
};

const getProductsStats = async (req, res) => {
  try {
    const db = getDB();

    const pipeline = [
      {
        $group: {
          _id: null,
          totalProducts: { $sum: 1 },
          averagePrice: { $avg: '$price' },
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' },
          totalPriceSum: { $sum: '$price' },
          uniqueNames: { $addToSet: '$name' },
        },
      },
      {
        $project: {
          _id: 0,
          totalProducts: 1,
          averagePrice: { $round: ['$averagePrice', 2] },
          minPrice: 1,
          maxPrice: 1,
          totalPriceSum: 1,
          uniqueProductNamesCount: { $size: '$uniqueNames' },
        },
      },
    ];

    const result = await db.collection('products').aggregate(pipeline).toArray();

    return res.status(200).json({
      message: 'Product statistics retrieved successfully.',
      stats: result[0] || {
        totalProducts: 0,
        averagePrice: 0,
        minPrice: 0,
        maxPrice: 0,
        totalPriceSum: 0,
        uniqueProductNamesCount: 0,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Failed to retrieve product statistics.',
      error: error.message,
    });
  }
};

module.exports = {
  createProductController,
  createProductsController,
  updateProductController,
  updateProductsController,
  replaceProductController,
  deleteProductController,
  deleteProductsController,
  findProductsController,
  findProductsByPriceRange,
  streamProductsWithCursor,
  getProductsStats,
};