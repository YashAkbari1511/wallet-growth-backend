const express = require('express');
const jwt = require('jsonwebtoken');
const Book = require('../models/Book');

const router = express.Router();

// Middleware to authenticate user
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key');
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Get all books for a user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const books = await Book.find({ owner: req.user.userId }).sort({ updatedAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a new book
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { title, description } = req.body;
    const newBook = new Book({ title, description, owner: req.user.userId });
    await newBook.save();
    res.json(newBook);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get a single book
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const book = await Book.findOne({ _id: req.params.id, owner: req.user.userId });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update a book's content and title
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { title, content } = req.body;

    const book = await Book.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.userId },
      { title, content },
      { returnDocument: 'after' }
    );
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a book permanently
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const book = await Book.findOneAndDelete({ _id: req.params.id, owner: req.user.userId });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted permanently' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
