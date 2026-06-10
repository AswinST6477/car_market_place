import dotenv from "dotenv";
import { cloudinary } from "../config/cloudinary.js";
dotenv.config();
export const uploadImageToCloudinary = async (base64Image) => {
  if (!base64Image || !base64Image.startsWith("data:")) {
    return null;
  }

  try {
    const result = await cloudinary.uploader.upload(base64Image, {
      folder: "shop_images",
      transformation: [{ width: 1000, height: 1000, crop: "limit" }],
    });
    return result.secure_url;
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    return null;
  }
};

export const uploadMultipleImagesToCloudinary = async (base64Images) => {
  if (!base64Images || !Array.isArray(base64Images)) {
    return [];
  }

  const uploadPromises = base64Images
    .filter((img) => img && img.startsWith("data:"))
    .map((img) => uploadImageToCloudinary(img));

  const results = await Promise.all(uploadPromises);
  return results.filter((url) => url !== null);
};
