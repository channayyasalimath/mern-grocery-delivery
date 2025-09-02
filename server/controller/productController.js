const Product = require("../model/product");


// Add Product
const addProduct = async (req, res) => {
  try {
    const imageUrls = req.files.map((file) => file.path);

    const { name, description, price, category, inStock } = req.body;

    const product = new Product({
      name,
      description,
      price,
      category,
      images: imageUrls,
      inStock,
    });

    await product.save();

    res.status(200).json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Get All Product Lists
const productList = async(req, res) => {
    try{

        const products=await Product.find();
        res.status(200).json(products)
    }catch(error){
        console.log(error);
        res.status(500).json({error:"Internal Server Error"})
    }
};

//Get Single Product
const productById = async(req, res) => {
    try{

        const productId=req.params.id;
        const product=await Product.findById(productId);
        if(!product){
            return res.status(404).json({message:"Product Not Found"});
        }else{
            return res.status(200).json(product)
        }
    }catch(error){
        console.log(error);
        res.status(500).json({error:"Internal Server Error"})
    }
};

//Change Product Instock
const changeStock = (req, res) => {};

//Edit Product
const updateProduct = (req, res) => {};

//Delete Product
const deleteProduct = (req, res) => {};

module.exports = {
  addProduct,
  productList,
  productById,
  changeStock,
  updateProduct,
  deleteProduct,
};
