import { findUserByEmail, createUser } from "../persistence/userRepository.js";
import {
  hashPassword,
  comparePassword,
  generateToken,
} from "../services/authService.js";

export const registerUser = async (email, password) => {
  if (!email || !password) {
    throw new Error("Please fill all fields");
  }

  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(password);

  const user = await createUser({
    email,
    password: hashedPassword,
  });

  return user;
};

export const loginUser = async (email, password) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error("User not found");
  }

  const isMatch = await comparePassword(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const token = generateToken(user._id);

  return token;
};
