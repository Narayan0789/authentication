import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";

const app = express();

/* middlewares */
app.use(cors());
app.use(express.json());

/* routes */
app.use("/api/auth", authRoutes);

app.listen(5000, () => {
  console.log("Backend running on port 5000 🚀");
});
