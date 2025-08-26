const Product = require('../models/Product');

const createProduct = async (req, res) => {
    try {
        const newProduct = await Product.create(req.body);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(400).json({ error: 'Could not create product', details: error.message });
    }
}

const readProductByID = async (req, res) => {
    try {
        const foundProduct = await Product.findById(req.params.id);
        if (foundProduct) {
            res.status(200).json(foundProduct)
        } else {
            res.status(404).json({ error: `Could not find product` });
        }
    } catch (error) {
        res.status(400).json({ error: `Could not find product`, details: error.message });
    }
}

const updateProduct = async (req, res) => {
    const options = { new: true };
    try {
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, options);
        if (updatedProduct) {
            res.status(200).json(foundProduct)
        } else {
            res.status(404).json({ error: `Could not find product` });
        }
    } catch (error) {
        res.status(400).json({ error: `Could not find product`, details: error.message });
    }
}

const deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (deletedProduct) {
            res.status(200).json({ message: `Product ${req.params.id} successfully deleted` });
        } else {
            res.status(404).json({ error: `Could not find product` });
        }
    } catch (error) {
        res.status(400).json({ error: `Could not find product`, details: error.message });
    }
}

const readProductsQueries = async (req, res) => {
    const page = 1;
    const limit = 10;

    const sortBy = () => {
        if (req.query.sortBy) {
            const priceQuerySplit = req.query.sortBy.split('_');
            const sortKey = priceQuerySplit[0];
            const sortDir = priceQuerySplit[1];
            return { [sortKey]: sortDir };
        } else {
            return {}
        }
    }

    const filterby = () => {
        const filter = {};
        const priceFilter = {};
        if(req.query.category){
            filter.category = req.query.category;
        } 
        if(req.query.minPrice) {
            priceFilter.$gte = req.query.minPrice;
        }
        if(req.query.maxPrice) {
            priceFilter.$lte = req.query.maxPrice;
        }
        if(req.query.minPrice || req.query.maxPrice){
            filter.price = priceFilter;
        }
        return filter;
    }
    
    try {
        const filteredProducts = await Product.find(filterby())
            .sort(sortBy())
            .skip((page - 1) * limit)
            .limit(limit)

        res.status(200).json(filteredProducts);
    } catch(error) {
        res.status(400).json({ error: `Could not find products`, details: error.message });
    }
}