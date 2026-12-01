const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require('../controllers/productController');

router.use(protect);

router.route('/').post(createProduct).get(getProducts);
router.route('/:id').get(getProductById).put(updateProduct).delete(deleteProduct);

module.exports = router;