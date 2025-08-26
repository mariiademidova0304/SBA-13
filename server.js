require('dotenv').config();
const express = require('express');
const app = express();
const connecttoDB = require('./config/connections');
const productRoutes = require('./routes/productRoutes');

app.use(express.json());

app.use('/', productRoutes);

connecttoDB();

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
})