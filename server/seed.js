import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import Admin from './models/Admin.js';
import Profile from './models/Profile.js';
import Skill from './models/Skill.js';
import Experience from './models/Experience.js';
import Project from './models/Project.js';
import {
  seedProfile,
  seedSkills,
  seedExperiences,
  seedProjects,
} from './data/seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config(); // fallback to server/.env if present

const runSeed = async () => {
  try {
    await connectDB();

    // 1. Admin account (idempotent upsert; updates password only if newly created or RESET_ADMIN=true)
    const adminEmail = (process.env.ADMIN_EMAIL || 'psinghpatel1997@gmail.com').toLowerCase().trim();
    const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

    const existingAdmin = await Admin.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await Admin.create({
        name: 'Praveen Singh',
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
      });
      console.log(`Created admin user: ${adminEmail}`);
    } else if (process.env.RESET_ADMIN === 'true') {
      existingAdmin.password = adminPassword;
      await existingAdmin.save();
      console.log(`Reset password for admin user: ${adminEmail}`);
    } else {
      console.log(`Admin user already exists: ${adminEmail} (set RESET_ADMIN=true to reset password)`);
    }

    // 2. Profile (upsert only defaults on insert so admin edits like resumeUrl/avatar persist)
    await Profile.findOneAndUpdate(
      { slug: 'primary' },
      { $setOnInsert: seedProfile },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
    console.log('Profile verified/seeded.');

    // 3. Skills (idempotent upsert by name + category)
    for (const skill of seedSkills) {
      await Skill.findOneAndUpdate(
        { name: skill.name, category: skill.category },
        { $set: skill },
        { upsert: true, new: true }
      );
    }
    console.log(`Seeded/updated ${seedSkills.length} skills.`);

    // 4. Experiences (idempotent upsert by role + company)
    for (const exp of seedExperiences) {
      await Experience.findOneAndUpdate(
        { role: exp.role, company: exp.company },
        { $set: exp },
        { upsert: true, new: true }
      );
    }
    console.log(`Seeded/updated ${seedExperiences.length} work experiences.`);

    // 5. Featured Projects (idempotent upsert by title; preserve uploaded Cloudinary image if present)
    for (const project of seedProjects) {
      const existing = await Project.findOne({ title: project.title });
      if (!existing) {
        await Project.create(project);
      } else {
        await Project.findByIdAndUpdate(existing._id, {
          $set: {
            description: project.description,
            techStack: project.techStack,
            category: project.category,
            liveUrl: project.liveUrl,
            featured: project.featured,
            order: project.order,
            githubUrl: existing.githubUrl || project.githubUrl,
          },
        });
      }
    }
    console.log(`Seeded/updated ${seedProjects.length} featured projects.`);

    console.log('\nSeed completed successfully!');
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

runSeed();
