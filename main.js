import "dotenv/config";
import express from "express";
import userRouter from "./routes/user.routes.js";
import urlRouter from "./routes/url.routes.js";
import { authenticationMiddleware } from "./middlewares/auth.middleware.js";

const app = express();
const PORT = process.env.PORT ?? 8000;

app.use(express.json());
app.use(authenticationMiddleware);

app.use("/user", userRouter);
app.use("/", urlRouter); // any route which contains a dynamic route must be at the last

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
