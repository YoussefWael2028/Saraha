
import joi from 'joi';
import { userGender } from './../../DB/models/User.model.js';

export const signUpSchema = {
  body: joi.object({
    name: joi.string().alphanum().min(2).max(10).required(),
    email: joi.string().email().required(),
    password: joi.string().min(6).required(),
    confirmedPassword: joi.string().valid(joi.ref('password')).required(),
    phone: joi.string().optional().allow(''),
    gender: joi.string().valid(userGender.male, userGender.female).required(),
    age: joi.number().min(16).max(80).required()
  })
};

export const signInSchema = {
  body: joi.object({
    email: joi.string().email().required(),
    password: joi.string().required()
  })
};

export const UpdatePasswordschema = {
  body: joi.object({
    oldpassword: joi.string().required(),
    newpassword: joi.string().min(6).required(),
    confirmedPassword: joi.string().valid(joi.ref('newpassword')).required()
  })
};

export const forgetPasswordschema = {
  body: joi.object({
    email: joi.string().email().required()
  })
};

export const resetPasswordschema = {
  body: joi.object({
    email: joi.string().email().required(),
    otp: joi.string().length(7).required(),
    newpassword: joi.string().min(6).required(),
    confirmedPassword: joi.string().valid(joi.ref('newpassword')).required()
  })
};

export const UpdateProfileSchema = {
  body: joi.object({
    name: joi.string().alphanum().min(2).max(10).optional(),
    email: joi.string().email().optional(),
    phone: joi.string().optional(),
    gender: joi.string().valid(userGender.male, userGender.female).optional(),
    age: joi.number().min(16).max(80).optional()
  })
};

export const FreezeSchema = {
  body: joi.object({
    id: joi.string().required()
  })
};
