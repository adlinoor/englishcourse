import express from "express";
import cors from "cors";
import { PORT } from "./config";
import authRoute from "./routes/auth.route";
import courseRoute from "./routes/course.route";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoute);
app.use("/api/courses", courseRoute);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
