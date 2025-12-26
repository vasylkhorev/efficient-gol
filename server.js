// server.js
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 8080;

// Add the SharedArrayBuffer isolation headers
app.use((req, res, next) => {
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
    res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
    next();
});

// Serve all files in this directory
app.use(express.static(__dirname));

// Directory index for convenience
app.get("/", (req, res) => {
    const files = fs.readdirSync(__dirname).filter(f => f.endsWith(".html"));
    const list = files.map(f => `<li><a href="${f}">${f}</a></li>`).join("");
    res.send(`
    <h2>Available versions</h2>
    <ul>${list}</ul>
    <p style="font-family:monospace;color:#666">Serving from ${__dirname}</p>
  `);
});

app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}/`);
});
