const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req, res) => {
  //Write your code here
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }
  if (users.some(user => user.username === username)) {
    return res.status(400).json({ message: "Username already exists" });
  }
  users.push({ username, password });
  return res.status(200).json({ message: "User registered successfully" });
});

// Get the book list available in the shop
public_users.get('/', function (req, res) {
  return res.status(200).json(books);
});

// Get the book list using async-await with Axios
public_users.get('/axios/books', async function (req, res) {
  try {
    const response = await axios.get('http://localhost:5000/');
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching books', error: error.message });
  }
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const { isbn } = req.params;
  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  return res.status(200).json(book);
});

// Get book details based on ISBN using async-await with Axios
public_users.get('/axios/isbn/:isbn', async function (req, res) {
  try {
    const { isbn } = req.params;
    const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);
    return res.status(200).json(response.data);
  } catch (error) {
    const status = error.response && error.response.status ? error.response.status : 500;
    const message = error.response && error.response.data && error.response.data.message ? error.response.data.message : 'Error fetching book by ISBN';
    return res.status(status).json({ message });
  }
});

// Get book details based on author
public_users.get('/author/:author', function (req, res) {
  //Write your code here
  const { author } = req.params;
  const book = Object.values(books).find(book => book.author === author);
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  return res.status(200).json(book);

});

// Get book details based on author using async-await with Axios
public_users.get('/axios/author/:author', async function (req, res) {
  try {
    const { author } = req.params;
    const response = await axios.get(`http://localhost:5000/author/${encodeURIComponent(author)}`);
    return res.status(200).json(response.data);
  } catch (error) {
    const status = error.response && error.response.status ? error.response.status : 500;
    const message = error.response && error.response.data && error.response.data.message ? error.response.data.message : 'Error fetching book by author';
    return res.status(status).json({ message });
  }
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
  //Write your code here
  const { title } = req.params;
  const book = Object.values(books).find(book => book.title === title);
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  return res.status(200).json(book);

});
// Get book details based on title using async-await with Axios
public_users.get('/axios/title/:title', async function (req, res) {
  try {
    const { title } = req.params;
    const response = await axios.get(`http://localhost:5000/title/${encodeURIComponent(title)}`);
    return res.status(200).json(response.data);
  } catch (error) {
    const status = error.response && error.response.status ? error.response.status : 500;
    const message = error.response && error.response.data && error.response.data.message ? error.response.data.message : 'Error fetching book by title';
    return res.status(status).json({ message });
  }
});

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
  //Write your code here
  const { isbn } = req.params;
  const book = books[isbn];
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  return res.status(200).json(book.reviews);

});

module.exports.general = public_users;
