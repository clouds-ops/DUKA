
import express from 'express';
import productRoutes from './routes/productRoutes.js';
import userroutes from './routes/userroutes.js';


// Initialize Express
const app = express();

// Middleware to read JSON request bodies
app.use(express.json());

//Product routes
app.use('/products', productRoutes);

//User routes.
app.use('/users', userroutes)

//Order routes.


// Welcome endpoint
app.get('/', (req, res) => {
    res.json({
        message: "Welcome to our Online Shop API",
        status: "Running"
    });
});

// Start the server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});