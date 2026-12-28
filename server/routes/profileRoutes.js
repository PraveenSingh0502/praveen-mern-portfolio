import express from 'express';
import Profile from '../models/Profile.js';
import { protect } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';
import {
  deleteFromCloudinary,
  uploadBufferToCloudinary,
} from '../config/cloudinary.js';
import { seedProfile } from '../data/seedData.js';

const router = express.Router();

const getOrCreateProfile = async () => {
  let profile = await Profile.findOne({ slug: 'primary' });
  if (!profile) {
    profile = await Profile.create(seedProfile);
  }
  return profile;
};

// GET /api/profile (public)
router.get('/', async (_req, res, next) => {
  try {
    const profile = await getOrCreateProfile();
    return res.json(profile);
  } catch (error) {
    return next(error);
  }
});

// PUT /api/profile (protected)
router.put('/', protect, async (req, res, next) => {
  try {
    const profile = await getOrCreateProfile();

    const editableFields = [
      'name',
      'role',
      'yearsExperience',
      'location',
      'availability',
      'email',
      'phone',
      'whatsappNumber',
      'linkedinUrl',
      'githubUrl',
      'summary',
      'resumeUrl',
    ];

    for (const field of editableFields) {
      if (req.body[field] !== undefined) {
        profile[field] = String(req.body[field]).trim();
      }
    }

    if (req.body.typingRoles !== undefined) {
      const roles = Array.isArray(req.body.typingRoles)
        ? req.body.typingRoles
        : String(req.body.typingRoles)
            .split('\n')
            .map((r) => r.trim());
      const filtered = roles.map((r) => String(r).trim()).filter(Boolean);
      if (filtered.length > 0) {
        profile.typingRoles = filtered;
      }
    }

    await profile.save();
    return res.json(profile);
  } catch (error) {
    return next(error);
  }
});

// POST /api/profile/avatar (protected, Cloudinary upload)
router.post('/avatar', protect, uploadImage.single('avatar'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please select an image file to upload.' });
    }

    const profile = await getOrCreateProfile();
    const oldPublicId = profile.avatarPublicId;

    const uploadResult = await uploadBufferToCloudinary(req.file.buffer, {
      folder: 'praveen-portfolio/profile',
      transformation: [
        { width: 600, height: 600, crop: 'fill', gravity: 'face' },
        { quality: 'auto', fetch_format: 'auto' },
      ],
    });

    profile.avatarUrl = uploadResult.secure_url;
    profile.avatarPublicId = uploadResult.public_id;
    await profile.save();

    if (oldPublicId) {
      await deleteFromCloudinary(oldPublicId);
    }

    return res.json(profile);
  } catch (error) {
    return next(error);
  }
});

// DELETE /api/profile/avatar (protected)
router.delete('/avatar', protect, async (_req, res, next) => {
  try {
    const profile = await getOrCreateProfile();
    if (profile.avatarPublicId) {
      await deleteFromCloudinary(profile.avatarPublicId);
    }
    profile.avatarUrl = '';
    profile.avatarPublicId = '';
    await profile.save();
    return res.json(profile);
  } catch (error) {
    return next(error);
  }
});

export default router;
