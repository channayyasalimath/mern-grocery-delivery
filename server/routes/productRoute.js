const express=require("express");
const router=express.Router();

const {addProduct, productList, productById, updateProduct, deleteProduct, changeStock}=require("../controller/productController");
const upload = require("../config/multer");

router.post('/addProduct',upload.array("images", 5),addProduct);
router.get('/list', productList);
router.get('/:id',productById);
router.put('/:id',updateProduct);
router.put('/:id',changeStock);
router.delete('/:id',deleteProduct);


module.exports=router;