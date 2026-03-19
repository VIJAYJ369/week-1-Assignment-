const Product = require('../models/Product');

// ─── CREATE ──────────────────────────────────────────────────────────────────
// POST /api/products
exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product,
    });
  } catch (err) {
    next(err);
  }
};

// ─── READ ALL ─────────────────────────────────────────────────────────────────
// GET /api/products
// Supports optional query params: ?category=Electronics&inStock=true&sort=price
exports.getAllProducts = async (req, res, next) => {
  try {
    const { category, inStock, sort, page = 1, limit = 10 } = req.query;

    // Build dynamic filter object
    const filter = {};
    if (category) filter.category = { $regex: category, $options: 'i' };
    if (inStock !== undefined) filter.inStock = inStock === 'true';

    // Sorting: e.g. sort=price or sort=-price (descending)
    const sortOption = sort ? sort.replace(',', ' ') : '-createdAt';

    const skip = (Number(page) - 1) * Number(limit);

    const [products, total] = await Promise.all([
      Product.find(filter).sort(sortOption).skip(skip).limit(Number(limit)),
      Product.countDocuments(filter),
    ]);

    res.json({
      success: true,
      count: products.length,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      data: products,
    });
  } catch (err) {
    next(err);
  }
};

// ─── READ ONE ─────────────────────────────────────────────────────────────────
// GET /api/products/:id
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: `Product with id '${req.params.id}' not found`,
      });
    }

    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// ─── UPDATE ───────────────────────────────────────────────────────────────────
// PUT /api/products/:id
exports.updateProduct = async (req, res, next) => {
  try {
    // If stock is being updated, recalculate inStock
    if (req.body.stock !== undefined) {
      req.body.inStock = req.body.stock > 0;
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,          // Return updated document
        runValidators: true, // Enforce schema validation on update
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        error: `Product with id '${req.params.id}' not found`,
      });
    }

    res.json({
      success: true,
      message: 'Product updated successfully',
      data: product,
    });
  } catch (err) {
    next(err);
  }
};

// ─── DELETE ───────────────────────────────────────────────────────────────────
// DELETE /api/products/:id
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: `Product with id '${req.params.id}' not found`,
      });
    }

    res.json({
      success: true,
      message: 'Product deleted successfully',
      data: product,
    });
  } catch (err) {
    next(err);
  }
};
