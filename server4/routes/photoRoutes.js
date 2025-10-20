import express from "express";
import { uploadPhoto, getPhotos, deletePhoto, updatePhoto, getPhotoById } from "../controllers/photoController.js";
import { authenticate } from "../middlewares/auth.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

// Get all photos (public)
router.get("/", getPhotos);

// Get photo by ID (public)
router.get("/:id", getPhotoById);

// Upload photo (protected)
router.post("/", authenticate, upload.single("photo"), uploadPhoto);

// Update photo (protected)
router.put("/:id", authenticate, upload.single("photo"), updatePhoto);

// Delete photo (protected)
router.delete("/:id", authenticate, deletePhoto);

export default router;
