export const chatSocket = (io) => {
  io.on("connection", (socket) => {
    socket.on("sendMessage", (msg) => {
      io.emit("receiveMessage", msg);
    });
  });
};