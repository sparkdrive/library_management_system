const express = require("express");
const { books } = require("../data/books.json");
const {users} = require("../data/user.json");

const { UserModel, BookModel } = require("../model");
const { getAllBooks, getSingleBookById, getAllIssuedBooks, addNewBook, updateBookById, deleteBookById } = require("../controller/book-control");

const router = express.Router();



router.get('/', getAllBooks)

 
router.get('/:id', getSingleBookById)  


router.post('/', addNewBook);




router.put('/:id', updateBookById);



router.delete('/:id', deleteBookById);



router.get('/issued/for-users', getAllIssuedBooks);

module.exports = router;