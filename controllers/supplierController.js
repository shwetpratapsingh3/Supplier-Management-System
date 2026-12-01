const Supplier = require('../models/Supplier');

exports.createSupplier = async (req, res) => {
  try {
    const { name, contactPerson, email, phone, address, category } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Supplier name is required' });
    }

    const supplier = await Supplier.create({
      name: name.trim(),
      contactPerson: contactPerson?.trim(),
      email: email?.toLowerCase().trim(),
      phone: phone?.trim(),
      address: address?.trim(),
      category: category?.trim(),
      createdBy: req.user
    });

    return res.status(201).json(supplier);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find({ createdBy: req.user }).sort({ createdAt: -1 });
    return res.json(suppliers);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getSupplierById = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }

    if (supplier.createdBy.toString() !== req.user) {
      return res.status(403).json({ message: 'Not authorized to access this supplier' });
    }

    return res.json(supplier);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.updateSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }

    if (supplier.createdBy.toString() !== req.user) {
      return res.status(403).json({ message: 'Not authorized to update this supplier' });
    }

    const updated = await Supplier.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    return res.json(updated);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.deleteSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);

    if (!supplier) {
      return res.status(404).json({ message: 'Supplier not found' });
    }

    if (supplier.createdBy.toString() !== req.user) {
      return res.status(403).json({ message: 'Not authorized to delete this supplier' });
    }

    await supplier.deleteOne();
    return res.json({ message: 'Supplier deleted' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};