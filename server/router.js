// server/router.js
const express = require("express");
const path = require("path");
const { readLibraryData, writeLibraryData, deleteRecord } = require("./services");

const router = express.Router();

// ===== Page Routes =====
router.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/library.html"));
});

router.get("/write-data", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/write-data.html"));
});

router.get("/view-data", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/view-data.html"));
});

// ===== API Routes =====

// GET all books
router.get("/get-books", (req, res) => {
    const data = readLibraryData();
    res.json(data);
});

// POST a new book
router.post("/submit-book", (req, res) => {
    const newBook = req.body;
    const savedBook = writeLibraryData(newBook);

    if (savedBook) {
        res.status(200).json({ message: "Book saved successfully!", data: savedBook });
    } else {
        res.status(500).json({ message: "Error saving book." });
    }
});

// DELETE a book by ID
router.delete("/delete-record", deleteRecord);

module.exports = router;
