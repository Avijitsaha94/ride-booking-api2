import jwt, { SignOptions } from "jsonwebtoken";
import { config } from "../config/env";
import { UserRole } from "../types";

interface TokenPayload {
  id: string;
  email: string;
  role: UserRole;
}

const accessTokenOptions: SignOptions = {
  expiresIn: config.jwt.expiresIn as SignOptions["expiresIn"],
};

const refreshTokenOptions: SignOptions = {
  expiresIn: config.jwt.refreshExpiresIn as SignOptions["expiresIn"],
};

export const generateAccessToken = (payload: TokenPayload): string =>
  jwt.sign(payload, config.jwt.secret as string, accessTokenOptions);

export const generateRefreshToken = (payload: TokenPayload): string =>
  jwt.sign(payload, config.jwt.refreshSecret as string, refreshTokenOptions);

export const verifyAccessToken = (token: string): TokenPayload =>
  jwt.verify(token, config.jwt.secret as string) as TokenPayload;

export const verifyRefreshToken = (token: string): TokenPayload =>
  jwt.verify(token, config.jwt.refreshSecret as string) as TokenPayload;
