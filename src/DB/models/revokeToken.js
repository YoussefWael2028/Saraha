import mongoose from 'mongoose';

const RevokeTokenSchema = new mongoose.Schema({
    tokenID: {
        type: String,
        required: true,
    },
    expireAt: {
        type: String,
        required: true
    },
},{
    timestamps: true
})
export const revokeTokenModel = mongoose.model('RevokeToken', RevokeTokenSchema);