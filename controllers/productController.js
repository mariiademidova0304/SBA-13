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
        //checking if product exists, throwing 404 if not found, 400 if there's some other poblem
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
            res.status(200).json(updatedProduct)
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
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    //James helped me with sorting, so we're checking whether query exists, if not - we return {},
    //if it does exist, we get asc or desc from the string by splitting it - dynamically sorting
    //then we use whatever option was put in a query and set it as value for the property from query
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

    //after we started talking about sorting, James suggested I also check if my filtering queries exist
    //so here we're checking if the query is there, then adding a property to variable that holds the filter
    //if not filters were added, we get {} filter - which is all products
    const filterby = () => {
        const filter = {};
        const priceFilter = {};
        //adding category if it's in the query
        if(req.query.category){
            filter.category = req.query.category;
        } 
        //adding minPrice to the object that's going to go into price filtering property
        //before it looked like:
        // { price : {
        //     $gte : req.query.minPrice,
        //     $lte : req.query.maxPrice
        // }}
        if(req.query.minPrice) {
            priceFilter.$gte = req.query.minPrice;
        }
        if(req.query.maxPrice) {
            priceFilter.$lte = req.query.maxPrice;
        }
        //if any of price filters exist we add the filtering object to the price property inside filter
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

module.exports = { createProduct, readProductByID, updateProduct, deleteProduct,readProductsQueries };