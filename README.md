This is a scalable API to manage product inventory.
Uses: Node.js, Express, Mongoose.
API handles CRUD operations, does filtering, sorting and pagination.

Dependencies to install: dotenv, express, mongoose

Project has one model - Product.
Product routes handle creating Product, reading Product, updating Product, deleting Product, as well as reading Products with advanced querying: by category, price, query parameters - all of those optional and can be skipped.
Pagination is set to default to 1 page, 10 items.