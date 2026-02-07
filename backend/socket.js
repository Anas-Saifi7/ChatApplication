const socketIO = require("socket.io");

let io;

exports.initSocket = (server) => {
  io = socketIO(server, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // 🔑 Join private room
    socket.on("joinRoom", ({ sender, receiver }) => {
      const roomId = [sender, receiver].sort().join("_");
      socket.join(roomId);
      console.log(`Joined room: ${roomId}`);
    });

    // ✉ Send message to room
    socket.on("sendMessage", (data) => {
      const roomId = [data.sender, data.receiver].sort().join("_");
      io.to(roomId).emit("receiveMessage", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};
