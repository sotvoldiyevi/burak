import dotenv from 'dotenv'
import mongoose from 'mongoose'
import app from "./app"
dotenv.config();


// 1) Server .env ichidan MONGO_URL ni oladi va avval MongoDB ga ulanadi.
mongoose.connect(process.env.MONGO_URL as string, {})
.then((data) => {
	console.log("MongoDB connection succeed");
	const PORT = process.env.PORT ?? 3003;
	// 2) MongoDB ulanishi muvaffaqiyatli bo‘lgach, Express server PORT da tinglay boshlaydi.
	app.listen(PORT, function() {
		console.info(`The server is running successfully on port: ${PORT}`);
		console.info(`Admin project on http://localhost:${PORT}/admin \n`);
	})
})
.catch((err) => console.log("ERROR on connection MongoDB", err));







// console.log("PORT:", process.env.PORT);

// console.log("MONGO_URL:", process.env.MONGO_URL);


// CLUSTER => DATABASE => COLLECTION => DOCUMENT
// import moment from 'moment'; |  const moment = require('moment');










// Architectural pattern: MVC, Dependency Injection, MVP

// Design pattern: Middleware, Decotar

// console.log("EXUCUTED");

// import moment from "moment"

// const currentTime = moment().format("YYYY MM DD");
// console.log(currentTime);

// const person: string = "Martin";
// const count: number = 100;
