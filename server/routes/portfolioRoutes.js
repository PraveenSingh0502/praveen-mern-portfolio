import express from 'express';
import Profile from '../models/Profile.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import Project from '../models/Project.js';

const router = express.Router();

// GET /api/portfolio - Single aggregated payload for initial fast render
router.get('/', async (_req, res, next) => {
  try {
    const [profile, skills, experiences, projects] = await Promise.all([
      Profile.findOne({ slug: 'primary' }).lean(),
      Skill.find().sort({ category: 1, order: 1, name: 1 }).lean(),
      Experience.find().sort({ order: 1, createdAt: -1 }).lean(),
      Project.find().sort({ featured: -1, order: 1, createdAt: -1 }).lean(),
    ]);

    return res.json({ profile, skills, experiences, projects });
  } catch (error) {
    return next(error);
  }
});

export default router;
