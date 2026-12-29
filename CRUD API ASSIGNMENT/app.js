// Import express

const express = require('express');
const app = express();
const port = 5123;
app.listen (port, () => {
    console.log(`Server is running on port ${port}`);
});


app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get('/api/data', (req, res) => {
    const data = {"message": "Hello from the API!", 
     "timestamp": new Date()};
    res.json(data);
});

// creating products
const products = [];
let nextId = 1;
app.use(express.json());
app.post('/api/products', (req, res) => {
    const{ id, name, priceInUsd, description, colour, size, quantity, origin, manufacturer, warranty, productionDate  } = req.body;
    if(!id || !name || !priceInUsd || !description || !colour || !size || !quantity || !origin || !manufacturer || !warranty || !productionDate
    ) {
        return res.status(400).json({ error: 'All fields are required' });
    }
    else {
        const newProduct = {id: nextId++, name, priceInUsd, description, colour, size, quantity, origin, manufacturer, warranty, productionDate };
        products.push(newProduct);
        res.status(201).json(newProduct);
    }
});
// Get all products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Delete product by ID
app.delete('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1);

    res.json({
        message: "Product deleted successfully",
        product: deletedProduct[0]
    });
});

// Update product by ID
app.put('/api/products/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, priceInUsd, description, colour, size, quantity, origin, manufacturer, warranty, productionDate } = req.body;

    product.name = name ?? product.name;
    product.priceInUsd = priceInUsd ?? product.priceInUsd;
    product.description = description ?? product.description;
    product.colour = colour ?? product.colour;
    product.size = size ?? product.size;
    product.quantity = quantity ?? product.quantity;
    product.origin = origin ?? product.origin;
    product.manufacturer = manufacturer ?? product.manufacturer;
    product.warranty = warranty ?? product.warranty;
    product.productionDate = productionDate ?? product.productionDate;
res.json({
        message: "Product updated successfully",
        product
    });
});
//  priceInUsd, description, colour, size, quantity, origin, manufacturer, warranty, productionDate
/*
// {
    "id": 1,
    "name": "HP Laptop",
    "priceInUsd": 450000,
    "description": "HP Core i5",
     "colour": "Silver",
      "size": "15 inches",
    "quantity": 5,
     "origin": "US",
      "manufacturer": "Nordibek",
 "warranty": "2 years",
  "productionDate": "12/07/2026"
}
*/