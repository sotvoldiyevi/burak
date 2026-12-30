import { ObjectId } from "mongoose"
import { MemberStatus, MemberType } from '../enums/member.enum'

export interface Member {
	_id: ObjectId;
	memberType: MemberType;
	merberStatus: MemberStatus;
	memberNick: string;
	memberPhone: string;
	memberPassword?: string;
	memberAddress?: string;
	memberDesc?: string;
	memberImage?: string;
	memberPoints: string;
	updatedAt: Date;
	createdAt: Date;
}

export interface MemberInput {
	memberType?: MemberType;
	merberStatus?: MemberStatus;
	memberNick: string;
	memberPhone: string;
	memberPassword: string;
	memberAddress?: string;
	memberDesc?: string;
	memberImage?: string;
	memberPoints?: string;
}

export interface LoginInput {
	memberNick: string;
	memberPassword: string;
}