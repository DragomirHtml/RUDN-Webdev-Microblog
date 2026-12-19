import express from "express";

const app = express();
app.use(express.json());

const port = Number(process.env.PORT ?? 3001);
app.listen(port);
