const express=require("express");
const router=express.Router();

const {addProduct, productList, productById}=require("../controller/productController");
const upload = require("../config/multer");

router.post('/addProduct',upload.array("images", 5),addProduct);
router.get('/list', productList);
router.get('/:id',productById);


module.exports=router;