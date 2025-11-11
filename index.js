import express, { json } from "express";
import connectDB from "./config/Db.js";
import corsConfig from "./config/cors.js";
import cookieParser from "cookie-parser";
import { PORT } from "./config/env.js";
import formRoute from "./routes/formRoute.js";
import cors from "cors";
const app = express();
const port = PORT;

// middleware
app.use(cors(corsConfig));
app.use(cookieParser());
app.use(json());

app.get("/", (req, res) => {
  res.send("welcome api tester");
});

app.use("/api/form", formRoute);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
  connectDB();
});
