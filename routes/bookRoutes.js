const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook
} = require('../controllers/bookController');

/**
 * GET /api/books
 * Public - list books
 */
router.get('/', getAllBooks);

/**
 * GET /api/books/:id
 * Public - get book
 */
router.get('/:id', getBookById);

/**
 * POST /api/books
 * Protected - create
 */
router.post('/', auth, createBook);

/**
 * PUT /api/books/:id
 * Protected - update
 */
router.put('/:id', auth, updateBook);

/**
 * DELETE /api/books/:id
 * Protected - delete
 */
router.delete('/:id', auth, deleteBook);

module.exports = router;
