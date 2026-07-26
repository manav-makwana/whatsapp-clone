import express from "express";
const app = express();
import http from "http";
const server = http.createServer(app);
import { Server } from "socket.io";
import mongoose from "mongoose";
import Msg from "./Model/msg.js";
import cors from "cors";
import errorMiddleware from "./middleware/error.js";
import authrouter from "./routes/auth.js";
import inforouter from "./routes/info.js";
import newrouter from "./routes/CRUD.js";
import connectSocket from "./socket/socket.js";
import uploadrouter from "./routes/upload.js";
import { owner } from "./function.js";

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

main()
  .then(() => {
    console.log("connection successful with DB");
  })
  .catch((error) => {
    console.log(error);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

// socket

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

connectSocket(io);

server.listen(3000, () => {
  console.log("listening on : 3000 pport");
});

// auth router
app.use("/auth", authrouter);

// all info router
app.use("/info", inforouter);

// all new/create router
app.use("/new", newrouter);

// all uploads routes
app.use("/upload", uploadrouter);

console.log(owner());

app.use(errorMiddleware);
