import express from 'express';
import Project from '../models/Project.js';
import { protect } from '../middleware/auth.js';
import { uploadImage } from '../middleware/upload.js';
import {
  deleteFromCloudinary,
  uploadBufferToCloudinary,
} from '../config/cloudinary.js';

const router = express.Router();

const parseTechStack = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => String(item).trim()).filter(Boolean);
        }
      } catch {
        // fallback to comma-separated parsing
      }
    }
    return trimmed
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

const parseBoolean = (value) => value === true || value === 'true' || value === '1';

// GET /api/projects (public)
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.featured === 'true') {
      filter.featured = true;
    }
    const projects = await Project.find(filter)
      .sort({ featured: -1, order: 1, createdAt: -1 })
      .lean();
    return res.json(projects);
  } catch (error) {
    return next(error);
  }
});

// GET /api/projects/:id (public)
router.get('/:id', async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id).lean();
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }
    return res.json(project);
  } catch (error) {
    return next(error);
  }
});

// POST /api/projects (protected, supports multipart image upload)
router.post('/', protect, uploadImage.single('image'), async (req, res, next) => {
  try {
    const { title, description, techStack, category, liveUrl, githubUrl, featured, order } =
      req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required.' });
    }

    let imageUrl = req.body.imageUrl ? String(req.body.imageUrl).trim() : '';
    let cloudinaryPublicId = '';

    if (req.file) {
      const uploadResult = await uploadBufferToCloudinary(req.file.buffer, {
        folder: 'praveen-portfolio/projects',
      });
      imageUrl = uploadResult.secure_url;
      cloudinaryPublicId = uploadResult.public_id;
    }

    const project = await Project.create({
      title: String(title).trim(),
      description: String(description).trim(),
      techStack: parseTechStack(techStack),
      category: category ? String(category).trim() : 'Full-Stack',
      liveUrl: liveUrl ? String(liveUrl).trim() : '',
      githubUrl: githubUrl ? String(githubUrl).trim() : '',
      imageUrl,
      cloudinaryPublicId,
      featured: parseBoolean(featured),
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
    });

    return res.status(201).json(project);
  } catch (error) {
    return next(error);
  }
});

// PUT /api/projects/:id (protected, supports replacing/removing image)
router.put('/:id', protect, uploadImage.single('image'), async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    const {
      title,
      description,
      techStack,
      category,
      liveUrl,
      githubUrl,
      featured,
      order,
      removeImage,
    } = req.body;

    if (title !== undefined) project.title = String(title).trim();
    if (description !== undefined) project.description = String(description).trim();
    if (techStack !== undefined) project.techStack = parseTechStack(techStack);
    if (category !== undefined) project.category = String(category).trim();
    if (liveUrl !== undefined) project.liveUrl = String(liveUrl).trim();
    if (githubUrl !== undefined) project.githubUrl = String(githubUrl).trim();
    if (featured !== undefined) project.featured = parseBoolean(featured);
    if (order !== undefined && Number.isFinite(Number(order))) {
      project.order = Number(order);
    }

    if (req.file) {
      const oldPublicId = project.cloudinaryPublicId;
      const uploadResult = await uploadBufferToCloudinary(req.file.buffer, {
        folder: 'praveen-portfolio/projects',
      });
      project.imageUrl = uploadResult.secure_url;
      project.cloudinaryPublicId = uploadResult.public_id;
      if (oldPublicId) {
        await deleteFromCloudinary(oldPublicId);
      }
    } else if (parseBoolean(removeImage)) {
      if (project.cloudinaryPublicId) {
        await deleteFromCloudinary(project.cloudinaryPublicId);
      }
      project.imageUrl = '';
      project.cloudinaryPublicId = '';
    } else if (req.body.imageUrl !== undefined && !project.cloudinaryPublicId) {
      project.imageUrl = String(req.body.imageUrl).trim();
    }

    await project.save();
    return res.json(project);
  } catch (error) {
    return next(error);
  }
});

// DELETE /api/projects/:id (protected, cleans up Cloudinary image)
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    if (project.cloudinaryPublicId) {
      await deleteFromCloudinary(project.cloudinaryPublicId);
    }

    await project.deleteOne();
    return res.json({ message: 'Project deleted successfully.', id: req.params.id });
  } catch (error) {
    return next(error);
  }
});

export default router;
