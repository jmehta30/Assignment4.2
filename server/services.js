// server/services.js
const fs = require("fs");
const path = require("path");

const filesDir = path.join(__dirname, "files");
const dataFilePath = path.join(filesDir, "library.json");

// Ensure folder and file exist
if (!fs.existsSync(filesDir)) fs.mkdirSync(filesDir, { recursive: true });
if (!fs.existsSync(dataFilePath)) fs.writeFileSync(dataFilePath, JSON.stringify([]));

// ===== Functions =====
function readLibraryData() {
    try {
        const data = fs.readFileSync(dataFilePath, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading library data:", error);
        return [];
    }
}

function writeLibraryData(newBook) {
    try {
        const libraryData = readLibraryData();
        const bookWithID = {
            ID: "lib" + Date.now(),
            bookTitle: newBook.title,
            author: newBook.author,
            publisher: newBook.publisher,
            yearPublished: newBook.yearPublished,
            isbn: newBook.isbn
        };
        libraryData.push(bookWithID);
        fs.writeFileSync(dataFilePath, JSON.stringify(libraryData, null, 4));
        return bookWithID;
    } catch (error) {
        console.error("Error writing library data:", error);
        return null;
    }
}

function getRecords(req, res) {
    if (fs.existsSync(dataFilePath)) {
        fs.readFile(dataFilePath, "utf8", (err, data) => {
            if (err) return res.status(500).json({ msg: err });

            let libraryData = [];
            try { libraryData = JSON.parse(data); }
            catch (parseErr) { console.error("Error parsing JSON:", parseErr); }

            res.json({ msg: "SUCCESS", fredData: libraryData });
        });
    } else {
        res.json({ msg: "SUCCESS", fredData: [] });
    }
}

// ===== New DELETE function =====
function deleteRecord(req, res) {
    const deleteID = req.body.id; // ID from client

    const libraryData = readLibraryData();
    const index = libraryData.findIndex(record => record.ID === deleteID);

    if (index === -1) {
        return res.status(404).json({ success: false, message: "Record not found" });
    }

    libraryData.splice(index, 1); // remove record

    try {
        fs.writeFileSync(dataFilePath, JSON.stringify(libraryData, null, 4));
        res.json({ success: true });
    } catch (err) {
        console.error("Error writing library data:", err);
        res.status(500).json({ success: false, message: "Failed to delete record" });
    }
}

// ===== Export all functions as a single object =====
const services = {
    readLibraryData,
    writeLibraryData,
    getRecords,
    deleteRecord // added delete function
};

module.exports = services;
