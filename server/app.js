// app.js
const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const router = require("./router");

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "../client")));

// Use router for all routes
app.use("/", router);

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
