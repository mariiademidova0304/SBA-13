const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.post('/api/products', (req,res) => {
    res.send(`Created product`);
})

router.get('/api/products/:id', )

router.put('/api/products/:id', )

router.delete('/api/products/:id', )

router.get('/api/products', )