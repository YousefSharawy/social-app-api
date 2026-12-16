import { ExtendedError, Socket } from "socket.io";
import { env } from "../config/env";
import jwt from "jsonwebtoken";

export function socketGuard(
  socket: Socket,
  next: (err?: ExtendedError) => void,
) {
  try {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error("Token is required"));
    const payload = jwt.verify(token, env.jwt.secret);
    socket.data.user = payload;
    next();
  } catch (error) {
    next(new Error("unauthorized"));
  }
}
