const express = require('express');
const router = express.Router();

const {
  getAllProducts,
  getProductById,
  addProduct,
  editProduct,
  restockProduct,
  moveToLcc,
  getLccTransfers,
  updateLccTransfer,
  deleteProduct,
  deleteLccTransfer
} = require('../controllers/productController');
const {
  requireAuth,
  requireAdmin,
  requirePermission,
  requireAnyPermission
} = require('../middleware/authMiddleware');

// Product CRUD routes
router.get('/', requireAuth, requirePermission('products', 'view'), getAllProducts);
router.post('/', requireAuth, requirePermission('products', 'create'), addProduct);

// Restock routes
router.post('/restock', requireAuth, requirePermission('products', 'edit'), restockProduct);
router.post('/:id/restock', requireAuth, requirePermission('products', 'edit'), restockProduct);

// Move to LCC (Transfer) routes
router.post('/transfer', requireAuth, requireAnyPermission([['products', 'edit'], ['lcc', 'create']]), moveToLcc);
router.post('/move-to-lcc', requireAuth, requireAnyPermission([['products', 'edit'], ['lcc', 'create']]), moveToLcc);
// Shared with Distribution page dropdown so Normal Users can pick LCC products
router.get('/transfers', requireAuth, requireAnyPermission([['lcc', 'view'], ['distribution', 'view']]), getLccTransfers);
router.patch('/transfers/:id', requireAuth, requirePermission('lcc', 'edit'), updateLccTransfer);
router.delete('/transfers/:id', requireAuth, requireAdmin, requirePermission('lcc', 'delete'), deleteLccTransfer);

// Single Product routes
router.get('/:id', requireAuth, requirePermission('products', 'view'), getProductById);
router.put('/:id', requireAuth, requirePermission('products', 'edit'), editProduct);
router.delete('/:id', requireAuth, requireAdmin, requirePermission('products', 'delete'), deleteProduct);

module.exports = router;
