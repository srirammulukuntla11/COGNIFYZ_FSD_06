const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  submitForm,
  getMySubmissions,
  getSubmission,
  updateSubmission,
  deleteSubmission,
  getAllSubmissions
} = require('../controllers/formController');
const { protect, authorize } = require('../middleware/auth');

// Validation rules for form submission
const formValidation = [
  body('formType').isIn(['contact', 'feedback', 'application', 'survey'])
    .withMessage('Invalid form type'),
  body('data').isObject().withMessage('Data must be an object')
];

// All routes below require authentication
router.use(protect);

// User routes
router.post('/submit', formValidation, submitForm);
router.get('/my-submissions', getMySubmissions);
router.get('/:id', getSubmission);
router.put('/:id', updateSubmission);
router.delete('/:id', deleteSubmission);

// Admin only routes
router.get('/all/submissions', authorize('admin'), getAllSubmissions);

module.exports = router;