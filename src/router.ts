import express, { Request, Response } from "express"; // express ni chaqirib olamiz express package dan
const router = express.Router(); // hamda 1 Variable hosil qilamiz 

router.get("/", (req: Request, res: Response) => {
	res.send("Home page")
});

router.get("/login", (req: Request, res: Response) => {
	res.send("Login page")
});

router.get("/signup", (req: Request, res: Response) => {
	res.send("Signup page")
});

export default router;