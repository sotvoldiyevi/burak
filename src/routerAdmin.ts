import express from "express"; // express ni chaqirib olamiz express package dan
import restaurantController from './controllers/restaurant.controller'
const routerAdmin = express.Router(); // hamda 1 Variable hosil qilamiz

routerAdmin.get("/", restaurantController.goHome); 

routerAdmin.get("/login", restaurantController.getLogin);

routerAdmin.get("/signup", restaurantController.getSignup);

export default routerAdmin;