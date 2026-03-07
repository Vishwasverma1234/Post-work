import { createContext, useContext } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");
const SocketContext = createContext(socket);

export const useSocket = () => useContext(SocketContext);