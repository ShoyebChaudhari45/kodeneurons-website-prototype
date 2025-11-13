import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import youtubeRouter from "./server/youtube.js";




dotenv.config();


const app = express();
const __dirname = path.resolve();

app.use(cors());
app.use(express.json());

// ✅ API route FIRST
app.use("/api/youtube", youtubeRouter);

// ✅ Serve React build
const buildPath = path.join(__dirname, "build");
app.use(express.static(buildPath));

// ✅ FIX: Use Regex instead of '*' for all other routes
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(buildPath, "index.html"));
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
