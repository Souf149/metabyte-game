import { errorHandler } from "./middleware/error-handler.js";


import express from "express";
import routes from "./routes/index.js";

const app = express();

app.use(express.json());

app.use("/api", routes);

export default app;

// After registering all routes:
app.use(errorHandler);