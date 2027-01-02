import express from 'express'
import morgan from "morgan"
import path from "path"
import { MORGAN_FORMAT } from "./libs/config"
import router from "./router"; // routerni chaqirib olamiz 
import routerAdmin from './router-admin'

 /** 1-ENTRANCE */
const app = express();
console.log("__dirname:", __dirname);
app.use(express.static(path.join(__dirname, "public")));
// 3) JSON yoki form yuborilgan so‘rov tanasini o‘qib, req.body ga joylaydi.
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan( MORGAN_FORMAT));

/** 2-SESSIONS */

/** 3-VIEWS */
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

/** 4-ROUTERS */
// SSR: EJS
// 4) /admin bilan boshlangan so‘rovlarni routerAdmin ga uzatadi.
app.use("/admin", routerAdmin); // SSR: EJS
app.use("/", router); // SPA: REACT

export default app;
