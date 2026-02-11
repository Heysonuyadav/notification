import app from "./src/App.js";
import connetDB from "./src/db/db.js";
import http from "http";
import { Server } from "socket.io";


connetDB();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

const roomsJoined = {};

io.on("connection", (socket) => {
  console.log("user connected:", socket.id);

  socket.on("joinRoom", (userId) => {
    socket.join(userId);
    roomsJoined[socket.id] = roomsJoined[socket.id] || [];

    if (!roomsJoined[socket.id].includes(userId)) {
      socket.join(userId);
      roomsJoined[socket.id].push(userId);

      console.log("user joined room:", userId);

       sendNotification(userId, "This is a single test notification!");
    }
});

  socket.on("disconnect", () => {
    console.log("user disconnected:", socket.id);

    delete roomsJoined[socket.id]
  });
});

const sendNotification = (userId, message) => {
  io.to(userId).emit("receiveNotification", { message });
};



server.listen(3000, () => {
  console.log("server running on 3000");
});
