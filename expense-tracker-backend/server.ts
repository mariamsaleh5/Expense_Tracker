import dotenv from "dotenv";
import app from "./src/app";
import pool from "./src/config/database";
import faceRoutes from "./src/routes/face.routes";

dotenv.config();

const PORT = process.env.PORT || 5000;

app.use("/face", faceRoutes);

pool
  .connect()
  .then((client) => {
    console.log("✅ Connected to PostgreSQL");
    client.release();

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Database connection failed");
    console.error(error);
  });