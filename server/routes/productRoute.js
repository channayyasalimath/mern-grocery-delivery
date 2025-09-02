const express = require("express");
const router = express.Router();

const {
  addProduct,
  productList,
  productById,
  updateProduct,
  deleteProduct,
  changeStock,
} = require("../controller/productController");
const upload = require("../config/multer");
const { jwtAuthMiddleware, isAdmin } = require("../utils/jwt");

router.post(
  "/addProduct",
  upload.array("images", 5),
  jwtAuthMiddleware,
  isAdmin,
  addProduct
);
router.get("/list", productList);
router.get("/:id", productById);
router.put("/:id", jwtAuthMiddleware, isAdmin, updateProduct);
router.put("/:id", jwtAuthMiddleware, isAdmin, changeStock);
router.delete("/:id", jwtAuthMiddleware, isAdmin, deleteProduct);

module.exports = router;
