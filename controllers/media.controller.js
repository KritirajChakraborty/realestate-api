import cloudinary from '../config/cloudinary.js';
import { errorHandler } from '../utils/error.js';

const uploadToCloudinary = (file, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      },
    );

    stream.end(file.buffer);
  });
};

export const uploadProfileImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return next(errorHandler(400, 'No image provided'));
    }

    const imageURL = await uploadToCloudinary(req.file, 'realestate/profile');

    res.status(200).json({
      success: true,
      imageURL,
    });
  } catch (error) {
    next(error);
  }
};

export const uploadListingImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return next(errorHandler(400, 'No images provided'));
    }

    const imageURLs = await Promise.all(
      req.files.map(file => uploadToCloudinary(file, 'realestate/listings')),
    );

    res.status(200).json({
      success: true,
      imageURLs,
    });
  } catch (error) {
    next(error);
  }
};
