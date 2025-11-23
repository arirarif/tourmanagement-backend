import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";

let server: Server;

const startServer = async () => {
  try {
    await mongoose.connect(envVars.DB_URL || "mongodb://localhost:27017/");
    console.log("connected to database!");

    server = app.listen(envVars.PORT, () => {
      console.log( `Server is running on port ${envVars.PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};
startServer();

process.on("unhandledRejection", () => {
  console.log("Unhandled Rejection detected ... server shutting down");

  if (server) {
    server.close(() => {
      console.log("Server shut down completed");
      process.exit(1);
    });
  }
  process.exit(1);
});