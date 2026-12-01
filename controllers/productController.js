const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

exports.createProduct = async (req, res) => {
  try {
    const { name, sku, price, stockQuantity, description, supplier } = req.body;

    if (!name || price === undefined || !supplier) {
      return res.status(400).json({ message: 'Name, price, and supplier ID are required' });
    }

    const supplierDoc = await Supplier.findById(supplier);
    if (!supplierDoc) {
      return res.status(404).json({ message: 'Supplier not found' });
    }

    if (supplierDoc.createdBy.toString() !== req.user) {
      return res.status(403).json({ message: 'Not authorized to add products for this supplier' });
    }

    const product = await Product.create({
      name: name.trim(),
      sku: sku?.trim().toUpperCase(),
      price,
      stockQuantity: stockQuantity ?? 0,
      description: description?.trim(),
      supplier,
      createdBy: req.user
    });

    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const filter = { createdBy: req.user };
    if (req.query.supplierId) {
      filter.supplier = req.query.supplierId;
    }

    const products = await Product.find(filter)
      .populate('supplier', 'name category email')
      .sort({ createdAt: -1 });

    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('supplier', 'name category email');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.createdBy.toString() !== req.user) {
      return res.status(403).json({ message: 'Not authorized to access this product' });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.createdBy.toString() !== req.user) {
      return res.status(403).json({ message: 'Not authorized to update this product' });
    }

    if (req.body.supplier) {
      const supplierDoc = await Supplier.findById(req.body.supplier);
      if (!supplierDoc) {
        return res.status(404).json({ message: 'Target supplier not found' });
      }
      if (supplierDoc.createdBy.toString() !== req.user) {
        return res.status(403).json({ message: 'Not authorized to assign this supplier' });
      }
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('supplier', 'name category email');

    return res.json(updated);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.createdBy.toString() !== req.user) {
      return res.status(403).json({ message: 'Not authorized to delete this product' });
    }

    await product.deleteOne();
    return res.json({ message: 'Product deleted' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};