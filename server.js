import express from "express";
import path, { dirname } from "path";
import url, { fileURLToPath } from "url";
import router from "./routes/messages.js";
import { connectDB } from "./config/db.js";

const app = express();
const Port = process.env.PORT || 8000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.status(200).sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/new", (req, res) => {
  res.status(200).sendFile(path.join(__dirname, "public", "messageForm.html"));
});

app.use("/api/messages", router);

app.listen(Port, () => console.log(`Server running on Port : ${Port}`));

connectDB();
