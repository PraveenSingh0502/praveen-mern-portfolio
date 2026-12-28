import express from 'express';
import Experience from '../models/Experience.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const parseHighlights = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

// GET /api/experiences (public)
router.get('/', async (_req, res, next) => {
  try {
    const experiences = await Experience.find().sort({ order: 1, createdAt: -1 }).lean();
    return res.json(experiences);
  } catch (error) {
    return next(error);
  }
});

// POST /api/experiences (protected)
router.post('/', protect, async (req, res, next) => {
  try {
    const { role, company, location, period, description, highlights, current, order } =
      req.body;

    if (!role || !company || !period || !description) {
      return res
        .status(400)
        .json({ message: 'Role, company, period, and description are required.' });
    }

    const experience = await Experience.create({
      role: String(role).trim(),
      company: String(company).trim(),
      location: location ? String(location).trim() : 'Indore, India',
      period: String(period).trim(),
      description: String(description).trim(),
      highlights: parseHighlights(highlights),
      current: Boolean(current),
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
    });

    return res.status(201).json(experience);
  } catch (error) {
    return next(error);
  }
});

// PUT /api/experiences/:id (protected)
router.put('/:id', protect, async (req, res, next) => {
  try {
    const experience = await Experience.findById(req.params.id);
    if (!experience) {
      return res.status(404).json({ message: 'Experience entry not found.' });
    }

    const { role, company, location, period, description, highlights, current, order } =
      req.body;

    if (role !== undefined) experience.role = String(role).trim();
    if (company !== undefined) experience.company = String(company).trim();
    if (location !== undefined) experience.location = String(location).trim();
    if (period !== undefined) experience.period = String(period).trim();
    if (description !== undefined) experience.description = String(description).trim();
    if (highlights !== undefined) experience.highlights = parseHighlights(highlights);
    if (current !== undefined) experience.current = Boolean(current);
    if (order !== undefined && Number.isFinite(Number(order))) {
      experience.order = Number(order);
    }

    await experience.save();
    return res.json(experience);
  } catch (error) {
    return next(error);
  }
});

// DELETE /api/experiences/:id (protected)
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id);
    if (!experience) {
      return res.status(404).json({ message: 'Experience entry not found.' });
    }
    return res.json({ message: 'Experience entry deleted.', id: req.params.id });
  } catch (error) {
    return next(error);
  }
});

export default router;
