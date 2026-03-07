import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import { chatSocket } from "./sockets/chatSocket.js";

dotenv.config();
connectDB();

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

chatSocket(io);

server.listen(5000, () => console.log("Server running"));