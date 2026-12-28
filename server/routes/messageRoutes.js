import express from 'express';
import rateLimit from 'express-rate-limit';
import Message from '../models/Message.js';
import Profile from '../models/Profile.js';
import { protect } from '../middleware/auth.js';
import { sendInquiryNotification } from '../config/mailer.js';

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many messages sent recently. Please try again in a few minutes.' },
});

// POST /api/messages (public contact form)
router.post('/', contactLimiter, async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res
        .status(400)
        .json({ message: 'Please fill in your name, email, subject, and message.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(email).trim())) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim().toLowerCase();
    const cleanSubject = String(subject).trim();
    const cleanMessage = String(message).trim();

    const saved = await Message.create({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
    });

    // Send email notification to owner inbox (never fails the submission if SMTP isn't ready)
    let emailSent = false;
    try {
      const profile = await Profile.findOne({ slug: 'primary' }).select('email').lean();
      const result = await sendInquiryNotification({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
        recipientEmail: profile?.email || 'psinghpatel1997@gmail.com',
      });
      emailSent = Boolean(result?.sent);
    } catch (mailError) {
      console.error('Failed to send inquiry notification email:', mailError.message);
    }

    return res.status(201).json({
      message: 'Thanks for reaching out! Your message has been received.',
      id: saved._id,
      emailSent,
    });
  } catch (error) {
    return next(error);
  }
});

// GET /api/messages (protected)
router.get('/', protect, async (_req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 }).lean();
    return res.json(messages);
  } catch (error) {
    return next(error);
  }
});

// PATCH /api/messages/:id/read (protected)
router.patch('/:id/read', protect, async (req, res, next) => {
  try {
    const read = typeof req.body.read === 'boolean' ? req.body.read : true;
    const updated = await Message.findByIdAndUpdate(
      req.params.id,
      { $set: { read } },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Message not found.' });
    }
    return res.json(updated);
  } catch (error) {
    return next(error);
  }
});

// DELETE /api/messages/:id (protected)
router.delete('/:id', protect, async (req, res, next) => {
  try {
    const deleted = await Message.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Message not found.' });
    }
    return res.json({ message: 'Message deleted successfully.', id: req.params.id });
  } catch (error) {
    return next(error);
  }
});

export default router;
