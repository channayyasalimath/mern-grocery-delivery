const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const { cloudinary } = require("../config/cloudinary"); 

// Cloudinary Storage Setup
const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    return {
      folder: "grocery_delivery",
      allowed_formats: ["jpg", "png", "jpeg"],
      public_id: file.originalname.split(".")[0], 
    };
  },
});

const upload = multer({ storage });

module.exports = upload;
