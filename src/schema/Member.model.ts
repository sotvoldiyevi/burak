import mongoose, { Schema } from 'mongoose'
import { MemberStatus, MemberType } from '../libs/enums/member.enum'

// Schema modellar ni 2 xil usulda quriladi
// 1 Schema first & 2 Code first

const memberSchema = new Schema ({
	// 11) Mongoose create() paytida quyidagi field turlari va cheklovlarini qo‘llaydi.
	memberType: {
		type: String,
		enum: MemberType,
	},

	memberStatus: {
		type: String,
		enum: MemberStatus,
		default: MemberStatus.ACTIVE, 
	},

	memberNick: {
		type: String,
		index: {unique: true, sparse: true },
		required: true
	},

	memberPhone: {
		type: String,
		index: {unique: true, sparse: true },
		required: true
	},

	memberPassword: {
		type: String,
		select: false,
		required: true
	},

	memberAddress: {
		type: String,
	},

	memberDesc: {
		type: String,
	},

	memberImage: {
		type: String,
	},

	memberPoints: {
		type: Number,
		default: 0,
	},
},
 { timestamps: true } // updatedAt, createdAt
);

export default mongoose.model('Member', memberSchema);
