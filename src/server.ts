import mongoose from "mongoose";
import app from "./app";

const port = 5000;

async function bootstrap() {
  try {
    await mongoose.connect("mongodb://localhost:27017/users");
    console.log("Connected to MongoDB!");
    app.listen(port, () => {
      console.log(`Example app listening on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to connect to MongoDB", error);
  }
}
bootstrap();
