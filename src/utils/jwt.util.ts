import jwt, { SignOptions } from "jsonwebtoken";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET as string;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET as string;

export const generateAccessToken = (payload: object): string => {
  const options: SignOptions = {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRES as SignOptions["expiresIn"],
  };

  return jwt.sign(payload, ACCESS_SECRET, options);
};

export const generateRefreshToken = (payload: object): string => {
  const options: SignOptions = {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRES as SignOptions["expiresIn"],
  };

  return jwt.sign(payload, REFRESH_SECRET, options);
};
