import { Server } from "socket.io";
import { Server as HttpServer } from "node:http";
import { socketGuard } from "./socket.guard";

export function initSocket(server: HttpServer) {
  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });
  io.use(socketGuard);
  io.on("connection", (socket) => {
    console.log("User connected");
  });
}
