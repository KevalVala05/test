import bcrypt from "bcrypt";
import { AppDataSource } from "../config/db";
import { User } from "../entities/user.entity";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt.util";

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

interface LoginInput {
  email: string;
  password: string;
}

const userRepository = AppDataSource.getRepository(User);

/**
 * Register new user
 */
export const register = async (data: RegisterInput) => {
  const { name, email, password } = data;

  const existingUser = await userRepository.findOne({
    where: { email },
  });

  if (existingUser) {
    throw { statusCode: 409, message: "User already exists" };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = userRepository.create({
    name,
    email,
    password: hashedPassword,
    roles: ["user"],
    is_email_verified: false,
  });

  await userRepository.save(user);

  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
};



/**
 * Login user
 */
export const login = async (data: LoginInput) => {
  const { email, password } = data;

  const user = await userRepository.findOne({
    where: { email },
  });

  if (!user) {
    throw { statusCode: 401, message: "Invalid credentials" };
  }

  if (!user.is_email_verified) {
    throw { statusCode: 403, message: "Email not verified" };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw { statusCode: 401, message: "Invalid credentials" };
  }

  const payload = {
    userId: user.id,
    roles: user.roles,
  };

  return {
    accessToken: generateAccessToken(payload),
    refreshToken: generateRefreshToken(payload),
  };
};
