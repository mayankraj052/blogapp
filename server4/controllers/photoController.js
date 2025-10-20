import fs from "fs";
import path from "path";
import { Photo } from "../models/photoModel.js";
import cloudinary from "../config/cloudinary.js";

// UPLOAD PHOTO
export const uploadPhoto = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const newPhoto = await Photo.create({
      user_id: req.user.id,
      title,
      description,
      url: req.file.path,       // Cloudinary URL
      filename: req.file.filename // Cloudinary public_id
    });

    res.status(201).json(newPhoto);
  } catch (err) {
    res.status(500).json({ message: "Upload failed", error: err.message });
  }
};

// GET ALL PHOTOS
export const getPhotos = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const { photos, totalPages } = await Photo.getAll({ page: Number(page), limit: Number(limit) });

    res.json({ photos, totalPages }); // send object with photos array
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch photos", error: err.message });
  }
};


// GET PHOTO BY ID
export const getPhotoById = async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: "Photo not found" });
    res.json(photo);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch photo", error: err.message });
  }
};

// DELETE PHOTO
export const deletePhoto = async (req, res) => {
  try {
    const photo = await Photo.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: "Photo not found" });
    if (photo.user_id !== req.user.id) return res.status(403).json({ message: "You are not the owner" });

    // Delete from Cloudinary
    if (photo.filename) await cloudinary.uploader.destroy(photo.filename);

    await Photo.delete(req.params.id);
    res.json({ message: "Photo deleted successfully", id: photo.id });
  } catch (err) {
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
};

export const updatePhoto = async (req, res) => {
  try {
    const { title, description } = req.body;

    const photo = await Photo.findById(req.params.id);
    if (!photo) return res.status(404).json({ message: "Photo not found" });
    if (photo.user_id !== req.user.id)
      return res.status(403).json({ message: "You are not owner of this post" });

    let url = photo.url;
    let filename = photo.filename;

    if (req.file) {
      // Delete old file from Cloudinary if exists
      if (photo.filename && cloudinary) {
        await cloudinary.uploader.destroy(photo.filename);
      }

      url = req.file.path || req.file.secure_url;
      filename = req.file.filename || req.file.public_id;
    }

    const updatedPhoto = await Photo.update({
      id: req.params.id,
      title: title || photo.title,
      description: description || photo.description,
      url,
      filename
    });

    res.status(200).json(updatedPhoto);
  } catch (err) {
    console.error("PUT /photos/:id error:", err);
    res.status(500).json({ message: "Failed to update photo", error: err.message });
  }
};

