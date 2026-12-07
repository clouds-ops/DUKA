import products from '../data/products.js';

// Get all products.
const getAllproducts = (req, res) => {
    res.json(products);
};



// Getting product by id
const getProductById = (req, res) => {

    const id = Number(req.params.id);
    const product = products.find(product => product.id ===id);

    if (!product) {
        return res.status(404).json({
            message: "product not found."
        });
    }

    res.json(product);
};



// Adding products.
const createproduct = (req, res) => {
    const newproduct = req.body;

    products.push(newproduct);

    res.status(201).json({
        message: "Product added successfully",
        product: newproduct
    });
};

//Deleting product.
const deleteproduct = (req, res) => {
    const id = Number(req.params.id);

    const index = products.findIndex(product => product.id === id);

    if (index === -1) {
    return res.status(404).json({
        message: "Product not found"
    });
}

    products.splice(index, 1);

    res.json({
    message: "Product deleted successfully"
});
};

//Updating product.
const updateproduct = (req, res) => {
    const id = Number(req.params.id);

    const index = products.findIndex(product => product.id === id);
    if (index === -1) {
    return res.status(404).json({
        message: "Product not found"
    });
}
    products[index] = {
    ...products[index],
    ...req.body
};
    res.json({
    message: "Product updated successfully",
    product: products[index]
});
};


export { getAllproducts, getProductById, createproduct,  deleteproduct, updateproduct };