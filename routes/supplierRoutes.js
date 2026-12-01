const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const {
  createSupplier,
  getSuppliers,
  getSupplierById,
  updateSupplier,
  deleteSupplier
} = require('../controllers/supplierController');

router.use(protect);

router.route('/').post(createSupplier).get(getSuppliers);
router.route('/:id').get(getSupplierById).put(updateSupplier).delete(deleteSupplier);

module.exports = router;