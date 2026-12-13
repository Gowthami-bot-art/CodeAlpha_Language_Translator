
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Serve HTML and CSS files
app.use(express.static(__dirname));

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Translation API
app.post("/translate", async (req, res) => {

    try {
        const { text, source, target } = req.body;

        if (!text || !source || !target) {
            return res.status(400).json({
                error: "Please provide all details"
            });
        }

        const url =
            "https://api.mymemory.translated.net/get?q=" +
            encodeURIComponent(text) +
            "&langpair=" + source + "|" + target;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok || data.responseStatus !== 200) {
            return res.status(502).json({
                error: "Translation service failed"
            });
        }

        res.json({
            translation: data.responseData.translatedText
        });

    } catch (error) {

        res.status(500).json({
            error: "Unable to translate text"
        });

    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
