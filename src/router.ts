import express from "express"; // express ni chaqirib olamiz express package dan
import memberController from './controllers/member.controller'
const router = express.Router(); // hamda 1 Variable hosil qilamiz

router.get("/", memberController.goHome); 

router.get("/login", memberController.getLogin);

router.get("/signup", memberController.getSignup);

export default router;