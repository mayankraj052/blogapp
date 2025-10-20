// import multer from "multer";
// import fs from "fs";
// import path from "path";

// // Ensure uploads folder exists
// const uploadPath = "./uploads";
// if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath);

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, uploadPath),
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, uniqueSuffix + path.extname(file.originalname));
//   },
// });

// const upload = multer({ storage });

// export default upload;

// middlewares/upload.js
import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "photos",
    allowed_formats: ["jpg", "jpeg", "png"],
    public_id: (req, file) => Date.now() + "-" + Math.round(Math.random() * 1e9),
  },
});

const upload = multer({ storage });

export default upload;
