const express = require('express');
const router = express.Router();

const productController = require('../controllers/product.controller');
const { verifyToken, allowRoles } = require('../middlewares/auth.middleware');

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

router.post(
    '/',
    verifyToken,
    allowRoles('ADMIN'),
    productController.createProduct
);

router.put(
    '/:id',
    verifyToken,
    allowRoles('ADMIN'),
    productController.updateProduct
);

router.delete(
    '/:id',
    verifyToken,
    allowRoles('ADMIN'),
    productController.deleteProduct
);

module.exports = router;