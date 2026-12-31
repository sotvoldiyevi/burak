import { Request, Response } from "express"
import { MemberType } from '../libs/enums/member.enum'
import { T } from "../libs/types/common"
import { LoginInput, MemberInput } from '../libs/types/member'
import MemberService from '../models/Member.service'

const restaurantController: T = {};
restaurantController.goHome = (req: Request, res: Response) => {
	try {
		console.log('goHome')
		res.send("Home page") // end, render, send, json, redirect.
	} catch (err) {
		console.log("Error, goHome:", err);
	}
};

restaurantController.getLogin = (req: Request, res: Response) => {
	try {
		console.log('getLogin')
		res.send("Login page")
	} catch (err) {
		console.log("Error, getLogin:", err);
	}
};	


restaurantController.getSignup = (req: Request, res: Response) => {
	try {
		console.log('getSignup')
		res.send("Signup page")
	} catch (err) {
		console.log("Error, getSignup:", err);
	}
};

restaurantController.processLogin = async (req: Request, res: Response) => {
	try {
		console.log('processLogin');
		console.log("body:", req.body);
		const input: LoginInput = req.body;

		const memberService = new MemberService();
		const result = await memberService.processLogin(input);


		res.send("result")
	} catch (err) {
		console.log("Error, processLogin:", err);
		res.send(err);
	}
};

restaurantController.processSignup = async  (req: Request, res: Response) => {
	try {
		console.log('processSignup')
		console.log("body:", req.body);

		// 6) Router yuborgan so‘rov ma’lumotlari req.body dan olinadi va MemberInput turi bilan belgilanadi.
		//step: 1
		const newMember: MemberInput = req.body;
		// 7) Bu endpoint orqali yaratilayotgan a’zoning turi RESTAURANT qilib belgilanadi.
		//step: 2
		newMember.memberType = MemberType.RESTAURANT;

		const memberService = new MemberService();
		// 8) Controller ma’lumotni service ga beradi va natijani kutadi.
		//step: 3
		const result = await memberService.processSignup(newMember);
		// 13) Service qaytargan natija HTTP javobi sifatida yuboriladi.
		//step: 8
		res.send(result);
	} catch (err) {
		console.log("Error, processSignup:", err);
		res.send(err);
	}
};

export default restaurantController;
