import express from "express"; // express ni chaqirib olamiz express package dan
import memberController from "./controllers/member.controller"
const router = express.Router(); // hamda 1 Variable hosil qilamiz

router.post("/login", memberController.login);
router.post("/signup", memberController.signup);


export default router;