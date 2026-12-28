import express from 'express';
import Skill, { SKILL_CATEGORIES } from '../models/Skill.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// GET /api/skills (public)
router.get('/', async (_req, res, next) => {
  try {
    const skills = await Skill.find().sort({ category: 1, order: 1, name: 1 }).lean();
    return res.json(skills);
  } catch (error) {
    return next(error);
  }
});

// POST /api/skills (protected)
router.post('/', protect, async (req, res, next) => {
  try {
    const { name, category, icon, order } = req.body;

    if (!name || !category) {
      return res.status(400).json({ message: 'Skill name and category are required.' });
    }

    if (!SKILL_CATEGORIES.includes(category)) {
      return res.status(400).json({
        message: `Invalid category. Must be one of: ${SKILL_CATEGORIES.join(', ')}`,
      });
    }

    const skill = await Skill.create({
      name: String(name).trim(),
      category,
      icon: icon ? String(icon).trim() : 'Code2',
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
    });

    return res.status(201).json(skill);
  } catch (error) {
    return next(error);
  }
});

// PUT /api/skills/:id (protected)
router.put('/:id', protect, async (req, res, next) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found.' });
    }

    const { name, category, icon, order } = req.body;

    if (name !== undefined) skill.name = String(name).trim();
    if (category !== undefined) {
      if (!SKILL_CATEGORIES.includes(category)) {
        return res.status(400).json({
          message: `Invalid category. Must be one of: ${SKILL_CATEGORIES.join(', ')}`,
        });
      }
      skill.category = category;
    }
    if (icon !== undefined) skill.icon = String(icon).trim();
    if (order !== undefined && Number.isFinite(Number(order))) {
      skill.order = Number(order);
    }

    await skill.save();
    return res.json(skill);
  } catch (error) {
    return next(error);
  }
});

// DELETE /api/skills/:id (protected)
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Skill not found.' });
    }
    return res.json({ message: 'Skill deleted.', id: req.params.id });
  } catch (error) {
    return next(error);
  }
});

export default router;
