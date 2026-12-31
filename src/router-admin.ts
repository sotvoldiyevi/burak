import express from "express"; // express ni chaqirib olamiz express package dan
import restaurantController from './controllers/restaurant.controller'
const routerAdmin = express.Router(); // hamda 1 Variable hosil qilamiz

/** Restaurant */
routerAdmin.get("/", restaurantController.goHome); 
// 5) POST /admin/signup so‘rovi shu route orqali processSignup controlleriga boradi.
routerAdmin
.get("/login", restaurantController.getLogin)
.post("/login", restaurantController.processLogin);

routerAdmin
.get("/signup", restaurantController.getSignup)
.post("/signup", restaurantController.processSignup);

/** Product */
/** User */
export default routerAdmin;
