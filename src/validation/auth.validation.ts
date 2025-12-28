import Joi from "joi";
import { password } from "./custom.validation";

export const register = {
  body: Joi.object().keys({
    email: Joi.string().email().min(5).max(50).required(),
    password: Joi.string().required().custom(password).messages({
      'password.tooShort': 'Password must be at least 8 characters',
      'password.noLetter': 'Password must contain at least 1 letter',
      'password.noNumber': 'Password must contain at least 1 number',
    }),
    name: Joi.string().min(3).max(50).required(),
  }),
};

export const login = {
  body: Joi.object().keys({
    email: Joi.string().email().min(5).max(50).required(),
    password: Joi.string().required(),
  }),
};

