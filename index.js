const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 5000;
//middleware
app.use(cors()); // allow all port
app.use(express.json()); 

app.get('/', (req,res)=>{
    res.send('server is fully running')
})

const products = [
    {id:1, name: "camera", price:"200$"},
    {id:2, name: "iphon 17 pro mas", price:"20-90$"},
    {id:3, name: "moto g54", price:"768$"},
    {id:4, name: "ninja", price:"3787$"},
    {id:5, name: "dextop", price:"9999$"}
]
app.get('/products',(req,res)=>{
    res.send(products);
})
app.post('/products',(req,res)=>{
    const newProducts = req.body;
    newProducts.id = products.length + 1;
    products.push(newProducts);
    res.send(newProducts);
})
app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})