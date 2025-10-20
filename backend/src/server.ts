import express from "express";
import cors from "cors";
import { puzzleNewHandler } from "./api/puzzleNewHandler";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));


app.get("/", (req, res) => {
  res.send("Sudoku backend is running.");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/puzzle/new", puzzleNewHandler);

app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
});
