const Product = require('../models/products.model');

const createProductController = async (req, res) => {
  try {
    const { name, price, description } = req.body;

    if (!name || price === undefined || !description) {
      return res.status(400).json({
        message: 'Name, price and description are required.',
      });
    }

    const newProduct = await Product.create({
      name,
      price: Number(price),
      description,
    });

    return res.status(201).json({
      message: 'Product created successfully.',
      insertedId: newProduct._id,
      product: newProduct.toObject(),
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
    const newProducts = [
      {
        name: 'Book',
        price: 40,
        description: 'A fascinating novel about adventure and discovery.',
      },
      {
        name: 'Guide to Web Development',
        price: 50,
        description: 'A comprehensive guide to web development.',
      },
      {
        name: 'Software Engineering Handbook',
        price: 33,
        description: 'A practical handbook for software engineers.',
      },
      {
        name: 'Advanced Web Development',
        price: 15,
        description: 'A detailed guide to advanced web development.',
      },
    ];

    const createdProducts = await Product.insertMany(newProducts);

    return res.status(201).json({
      message: 'Products created successfully.',
      insertedIds: createdProducts.map((product) => product._id),
      products: createdProducts.map((product) => product.toObject()),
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
    const { name } = req.params;
    const { price, description } = req.body;

    if (!name || price === undefined || !description) {
      return res.status(400).json({
        message: 'Name, price and description are required.',
      });
    }

    const updatedProduct = await Product.findOneAndUpdate(
      { name },
      {
        $set: {
          price: Number(price),
          description,
        },
      },
      {
        new: true,
        runValidators: true,
      }
    ).lean();

    if (!updatedProduct) {
      return res.status(404).json({
        message: 'Product not found.',
      });
    }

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
    const { price } = req.body;

    if (price === undefined) {
      return res.status(400).json({
        message: 'New price is required.',
      });
    }

    const normalizedPrice = Number(price);

    const result = await Product.updateMany(
      { price: { $lt: 30 } },
      { $set: { price: normalizedPrice } },
      { runValidators: true }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        message: 'Products not found.',
      });
    }

    const updatedProducts = await Product.find({ price: normalizedPrice }).lean();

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
    const { name, price, description } = req.body;

    if (!name || price === undefined || !description) {
      return res.status(400).json({
        message: 'Name, price and description are required.',
      });
    }

    const replacedProduct = await Product.findOneAndReplace(
      { name: req.params.name },
      {
        name,
        price: Number(price),
        description,
        createdAt: new Date(),
      },
      {
        new: true,
        runValidators: true,
      }
    ).lean();

    if (!replacedProduct) {
      return res.status(404).json({
        message: 'Product not found.',
      });
    }

    return res.status(200).json({
      message: 'Product replaced successfully.',
      matchedCount: 1,
      modifiedCount: 1,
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
    const result = await Product.deleteOne({ name: req.params.name });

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
    const result = await Product.deleteMany({ price: { $lt: 30 } });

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
    const products = await Product.find({ price: { $gt: 40 } }).lean();

    if (products.length === 0) {
      return res.status(404).json({
        message: 'Products not found.',
      });
    }

    return res.status(200).json({
      message: 'Products found successfully.',
      products,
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
    const minPrice = parseFloat(req.query.minPrice);
    const maxPrice = parseFloat(req.query.maxPrice);

    if (isNaN(minPrice) || isNaN(maxPrice)) {
      return res.status(400).json({
        message: 'minPrice and maxPrice must be valid numbers.',
      });
    }

    const products = await Product.find(
      {
        price: { $gte: minPrice, $lte: maxPrice },
      },
      {
        name: 1,
        price: 1,
        _id: 0,
      }
    ).lean();

    if (products.length === 0) {
      return res.status(404).json({
        message: 'Products not found.',
      });
    }

    return res.status(200).json({
      message: 'Products found successfully.',
      products,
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
    const minPrice = Number(req.query.minPrice ?? 0);
    const limit = Number(req.query.limit ?? 50);

    const cursor = Product.find(
      { price: { $gte: minPrice } },
      { name: 1, price: 1, description: 1, createdAt: 1 }
    )
      .sort({ price: -1 })
      .limit(limit)
      .lean()
      .cursor();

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
    const result = await Product.aggregate([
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
    ]);

    return res.status(200).json({
      message: 'Product statistics retrieved successfully.',
      stats:
        result[0] || {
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