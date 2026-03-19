const router = require('express').Router();
const productController = require('../controllers/productController');
const {
  validateCreateProduct,
  validateUpdateProduct,
  validateObjectId,
} = require('../middleware/validateProduct');

// ─── /api/products ────────────────────────────────────────────────────────────

// GET all products (with optional filtering & pagination)
router.get('/', productController.getAllProducts);

// GET single product by ID
router.get('/:id', validateObjectId, productController.getProductById);

// POST create a new product
router.post('/', validateCreateProduct, productController.createProduct);

// PUT update a product by ID
router.put('/:id', validateObjectId, validateUpdateProduct, productController.updateProduct);

// DELETE remove a product by ID
router.delete('/:id', validateObjectId, productController.deleteProduct);

module.exports = router;
