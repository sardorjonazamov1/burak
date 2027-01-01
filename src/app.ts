import express from "express";
import path from "path";
import router from "./router";
import routerAdmin from "./router-admin";
import morgan from "morgan";  // type ga bogliq package ham kk
import { MORGAN_FORMAT } from "./libs/config";
/** 1- ENTRANCE **/
const app = express();
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended: true }));
app.use(express.json());
app.use(morgan(MORGAN_FORMAT));
/* Project Standards:
   - Logging Standards
   - Naming Standards:
      Cammel Case - function, method, variable
      Pascal case - class
      Kebab Case - folder, file
      Snake Case - css
   - Error-Handling Standards
*/

/** 2- SESSION **/
/** 3- VIEWS **/
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

/** 4- ROUTERS **/
app.use("/admin", routerAdmin)  // BSSR: EJS
app.use("/", router);           // Middleware DP | SPA: REACT

/*
 Traditional API
 Rest API
 GraphQL API
 ...
*/
export default app; // module.exports = app;


//MODEL - SCHEME(WORKS WITH THE DATABASE) AND SERVICE(WORKS WITH THE CONTROLLER)