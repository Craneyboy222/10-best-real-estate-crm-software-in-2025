import Joi from 'joi';

export const userSchema = Joi.object({
  username: Joi.string().min(3).max(30).required(),
  password: Joi.string().min(8).required(),
  email: Joi.string().email().required(),
});

export const reviewSchema = Joi.object({
  user_id: Joi.number().integer().required(),
  crm_id: Joi.number().integer().required(),
  rating: Joi.number().integer().min(1).max(5).required(),
  review: Joi.string().max(1000),
});