const express = require('express');
const {
  createProductController,
  createProductsController,
  updateProductController,
  updateProductsController,
  replaceProductController,
  deleteProductController,
  deleteProductsController,
  findProductsController,
  findProductsByPriceRange,

} = require('../controllers/product.controller');

const router = express.Router();

router.post('/create', createProductController);
router.post('/create-many', createProductsController);

router.put('/update/:name', updateProductController);
router.put('/update-price', updateProductsController);

router.put('/replace/:name', replaceProductController);

router.delete('/delete/:name', deleteProductController);
router.delete('/delete-cheap', deleteProductsController);

router.get('/find-expensive', findProductsController);
router.get('/find-by-price-range', findProductsByPriceRange);


module.exports = router;