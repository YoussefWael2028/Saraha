import express from 'express';
import bootstrap from './app.controller.js';

import nodemailer from 'nodemailer';

const app = express();
const port = 3000;

bootstrap(app, express);

app.use("/demo", (req, res, next) => {
  return res.status(404).json({ message: "404 URL Not Found" });
});

app.listen(port, () => console.log(`App listening on port ${port}`));
