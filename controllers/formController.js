const FormData = require('../models/FormData');
const { validationResult } = require('express-validator');

// @desc    Create form submission
// @route   POST /api/forms/submit
// @access  Private
exports.submitForm = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }

    const { formType, data } = req.body;
    
    // Add user ID from authenticated user
    const formData = await FormData.create({
      user: req.user.id,
      formType,
      data
    });

    res.status(201).json({
      success: true,
      data: formData
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all form submissions for authenticated user
// @route   GET /api/forms/my-submissions
// @access  Private
exports.getMySubmissions = async (req, res) => {
  try {
    const submissions = await FormData.find({ user: req.user.id })
      .sort('-createdAt');
    
    res.status(200).json({
      success: true,
      count: submissions.length,
      data: submissions
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single form submission
// @route   GET /api/forms/:id
// @access  Private
exports.getSubmission = async (req, res) => {
  try {
    const submission = await FormData.findById(req.params.id);
    
    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Submission not found'
      });
    }

    // Make sure user owns the submission or is admin
    if (submission.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this submission'
      });
    }

    res.status(200).json({
      success: true,
      data: submission
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update form submission
// @route   PUT /api/forms/:id
// @access  Private
exports.updateSubmission = async (req, res) => {
  try {
    let submission = await FormData.findById(req.params.id);
    
    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Submission not found'
      });
    }

    // Make sure user owns the submission
    if (submission.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to update this submission'
      });
    }

    submission = await FormData.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      data: submission
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete form submission
// @route   DELETE /api/forms/:id
// @access  Private
exports.deleteSubmission = async (req, res) => {
  try {
    const submission = await FormData.findById(req.params.id);
    
    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Submission not found'
      });
    }

    // Make sure user owns the submission
    if (submission.user.toString() !== req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to delete this submission'
      });
    }

    await submission.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get all submissions (Admin only)
// @route   GET /api/forms/all
// @access  Private/Admin
exports.getAllSubmissions = async (req, res) => {
  try {
    const submissions = await FormData.find()
      .populate('user', 'name email')
      .sort('-createdAt');
    
    res.status(200).json({
      success: true,
      count: submissions.length,
      data: submissions
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};