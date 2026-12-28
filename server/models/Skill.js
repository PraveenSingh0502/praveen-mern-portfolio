import mongoose from 'mongoose';

export const SKILL_CATEGORIES = [
  'Frontend',
  'Backend',
  'Databases & Caching',
  'Cloud, DevOps & Tools',
];

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Skill category is required'],
      enum: SKILL_CATEGORIES,
    },
    icon: {
      type: String,
      trim: true,
      default: 'Code2',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

skillSchema.index({ category: 1, order: 1, name: 1 });

export default mongoose.model('Skill', skillSchema);
