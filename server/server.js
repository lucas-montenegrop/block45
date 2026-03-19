import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Block 45 server is running.");
});

app.use("/api/auth", authRouter);
app.use(errorHandler);

await connectDB();

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
