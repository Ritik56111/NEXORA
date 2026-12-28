const router = require('express').Router();
const Contact = require('../models/Contact');
const sendContactEmail = require('../utils-email');

router.post('/', async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (![name, email, subject, message].every(
      value => typeof value === 'string' && value.trim()
    )) {
      return res.status(400).json({
        message: 'All fields are required.'
      });
    }

    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim()
    });

    let emailSent = false;

    try {
      await sendContactEmail({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim()
      });
      emailSent = true;
    } catch (mailError) {
      console.error('Email notification failed:', mailError.message);
    }

    res.status(201).json({
      success: true,
      message: emailSent
        ? 'Message submitted successfully.'
        : 'Message saved, but email notification is unavailable.',
      id: contact._id,
      emailSent
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;