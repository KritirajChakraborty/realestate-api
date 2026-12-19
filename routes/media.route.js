import express from 'express';

import {
  uploadProfileImage,
  uploadListingImages,
} from '../controllers/media.controller.js';

import upload from '../utils/upload.js';
import { verifyUser } from '../utils/verifyUser.js';

const router = express.Router();

router.post('/profile', verifyUser, upload.single('image'), uploadProfileImage);

router.post(
  '/listings',
  verifyUser,
  upload.array('images', 6),
  uploadListingImages,
);

export default router;
