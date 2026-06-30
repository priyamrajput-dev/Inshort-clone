import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
import fs from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;

    const isConfigured = process.env.CLOUDINARY_CLOUD_NAME && 
                         process.env.CLOUDINARY_API_KEY && 
                         process.env.CLOUDINARY_API_SECRET;

    if (isConfigured) {
      // Upload the file to cloudinary
      const response = await cloudinary.uploader.upload(localFilePath, {
        resource_type: 'auto',
        folder: 'news_platform',
      });
      
      // Remove local file
      if (fs.existsSync(localFilePath)) {
        fs.unlinkSync(localFilePath);
      }
      return response;
    }
  } catch (error) {
    console.error("Cloudinary upload failed, falling back to local storage:", error);
  }

  // Local Fallback: move file to public/uploads and return local URL
  try {
    if (fs.existsSync(localFilePath)) {
      const filename = path.basename(localFilePath);
      const targetDir = path.join(__dirname, '../../public/uploads');
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      const targetPath = path.join(targetDir, filename);
      fs.renameSync(localFilePath, targetPath);
      
      const port = process.env.PORT || 8001;
      return {
        secure_url: `http://localhost:${port}/uploads/${filename}`
      };
    }
  } catch (err) {
    console.error("Local fallback storage failed:", err);
    // Cleanup file if everything fails
    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }
  }
  return null;
};

export const deleteFromCloudinary = async (publicId) => {
  try {
    if (!publicId) return null;
    const response = await cloudinary.uploader.destroy(publicId);
    return response;
  } catch (error) {
    console.error("Cloudinary deletion failed:", error);
    return null;
  }
};

export const extractPublicId = (url) => {
  if (!url) return null;
  try {
    const parts = url.split('/');
    const uploadIndex = parts.indexOf('upload');
    if (uploadIndex === -1) return null;
    
    // Slice everything after the version tag (e.g. v1623... or similar)
    let publicIdWithFormat = parts.slice(uploadIndex + 2).join('/');
    const dotIndex = publicIdWithFormat.lastIndexOf('.');
    if (dotIndex !== -1) {
      publicIdWithFormat = publicIdWithFormat.substring(0, dotIndex);
    }
    return publicIdWithFormat;
  } catch (e) {
    return null;
  }
};

export default cloudinary;
