import express from "express";
// import PodcastController from "./src/controllers/PodcastController";

import podcastRouter from "./src/routers/podcastRouter.js";
import userRoute from "./src/routers/userRoute.js";
// ## Задание 12. Платформа для подкастов
import connectDB
 from "./src/config/db.js";
import fileUpload from 'express-fileupload'
import { fileURLToPath } from "url"
import path from "path";
const __fileName = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__fileName)
const PORT = 5000;
const app = express();
app.use(express.json())
app.use(fileUpload({}));
app.use("/files" , express.static(path.resolve(__dirname , "files")))


connectDB();




app.use("/api/podcast" , podcastRouter )
app.use("/api/user" , userRoute )









app.listen(PORT, () => {
  console.log("Сервер успешно запущен: " + PORT);
});
