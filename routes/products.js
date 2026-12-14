

import express from "express";
const products = express.Router();

let productsList =
     [ { id: 1, name: "Laptop", price: 1200 },
     { id: 2, name: "Phone", price: 800 } ];

// console.log(productsList);

products.get('/',(request, response)=>{
response.json(productsList);

})

products.post('/',(request, response)=>{
    console.log("isnide post");
    const NewProduct = {
        id: productsList.length + 1,
        name: request.body.name,
        price: request.body.price
    };
    console.log(NewProduct);

    productsList.push(NewProduct);
    response.json(NewProduct);
   
})


products.delete('/:id', (request, response)=>{
    const id = Number(request.params.id);
    productsList = productsList.filter(product => product.id !== id);
    console.log("product deleted");
    response.json(productsList);
   
})


export default products;
