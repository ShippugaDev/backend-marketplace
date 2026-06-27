const express = require('express');
const router = express.Router();

const categoryController = require('../controllers/category.controller');
const { verifyToken, allowRoles } = require('../middlewares/auth.middleware');

router.get('/', categoryController.getAllCategories);

router.post(
    '/',
    verifyToken,
    allowRoles('ADMIN'),
    categoryController.createCategory
);

module.exports = router;