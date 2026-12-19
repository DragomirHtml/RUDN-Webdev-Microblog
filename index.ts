import express from "express";
import { usersRouter } from "./routes/users.routes.ts";
import { handleError, notFound } from "./middleware/errors.ts";

const app = express();
app.use(express.json());
app.use(usersRouter);
app.use(notFound);
app.use(handleError);

const port = Number(process.env.PORT ?? 3001);
app.listen(port);
