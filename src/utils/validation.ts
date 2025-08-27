import Joi from 'joi';

export const validateUserRegistration = (data) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(30).required(),
    password: Joi.string().min(8).required(),
    email: Joi.string().email().required()
  });
  return schema.validate(data);
};

export const validateCRMId = (id) => {
  const schema = Joi.number().integer().positive();
  return schema.validate(id);
};