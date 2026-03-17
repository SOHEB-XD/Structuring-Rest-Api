const express = require('express');

const router = express.Router();

let products = [
    { id: 1, name: 'Laptop', price: 999, quantity: 5 },
    { id: 2, name: 'Mouse', price: 25, quantity: 50 }
];

let orders = [];

router.get('/products', (req, res) => {
    res.json(products);
});

router.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
});

router.post('/products', (req, res) => {
    const { name, price, quantity } = req.body;
    const product = {
        id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name,
        price,
        quantity
    };
    products.push(product);
    res.status(201).json(product);
});

router.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ message: 'Product not found' });
    Object.assign(product, req.body);
    res.json(product);
});

router.patch('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ message: 'Product not found' });
    Object.assign(product, req.body);
    res.json(product);
});

router.delete('/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: 'Product not found' });
    const deletedProduct = products.splice(index, 1);
    res.json(deletedProduct[0]);
});

module.exports = router;