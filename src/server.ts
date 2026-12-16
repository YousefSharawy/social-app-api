import mongoose from "mongoose";
import { createApp } from "./app";
import http from "node:http";
import "./lib/db/connection";
import { Server } from "socket.io";
import { initSocket } from "./lib/socket.io/socket";
const app = createApp();
const server = http.createServer(app);
server.listen(3000, () => console.log("Server is running on port 3000"));
initSocket(server);
async function shutdown() {
  mongoose.disconnect();
  server.close();
  process.exit(0);
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
