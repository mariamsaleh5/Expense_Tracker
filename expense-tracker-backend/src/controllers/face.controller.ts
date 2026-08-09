import { Request, Response } from "express";
import axios from "axios";
import fs from "fs";
import FormData from "form-data";
import pool from "../config/database";

export const registerFace = async (
  req: Request,
  res: Response
) => {
  try {
    // 1. Check user
    if (!req.user || typeof req.user === "string") {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const userId = req.user.id;

    // 2. Check uploaded image
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    console.log("👤 User ID:", userId);
    console.log("📸 Image:", file.path);

    // 3. Prepare image for Python
    const formData = new FormData();

    formData.append(
      "image",
      fs.createReadStream(file.path)
    );

    // 4. Send image to Python
    console.log("🐍 Sending image to Python...");

    const pythonResponse = await axios.post(
      "http://127.0.0.1:5001/generate-embedding",
      formData,
      {
        headers: {
          ...formData.getHeaders(),
        },
        maxBodyLength: Infinity,
      }
    );

    console.log("✅ Python response received");

    const embedding = pythonResponse.data.embedding;

    if (!embedding) {
      return res.status(400).json({
        success: false,
        message: "Could not generate face embedding",
      });
    }

    console.log(
      "🧠 Embedding generated:",
      embedding.length
    );

    // 5. Save embedding in PostgreSQL
    await pool.query(
      `
      UPDATE users
      SET face_embedding = $1
      WHERE id = $2
      `,
      [
        JSON.stringify(embedding),
        userId,
      ]
    );

    console.log("💾 Face embedding saved");

    // 6. Delete temporary uploaded image
    if (fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }

    // 7. Send response
    return res.status(200).json({
      success: true,
      message: "Face registered successfully",
    });

  } catch (error: any) {
    console.log("========== FACE REGISTER ERROR ==========");
    console.log(error.message);
    console.log(error.response?.data);
    console.log("=========================================");

    return res.status(500).json({
      success: false,
      message:
        error.response?.data?.message ||
        "Face registration failed",
    });
  }
};
export const verifyFace = async (
  req: Request,
  res: Response
) => {
  try {
    // 1. Check authenticated user
    if (!req.user || typeof req.user === "string") {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const userId = req.user.id;

    // 2. Check uploaded image
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    console.log("🔐 Verifying face for user:", userId);
    console.log("📸 New image:", file.path);

    // 3. Get saved face embedding
    const userResult = await pool.query(
      `
      SELECT face_embedding
      FROM users
      WHERE id = $1
      `,
      [userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const savedEmbedding =
      userResult.rows[0].face_embedding;

    if (!savedEmbedding) {
      return res.status(400).json({
        success: false,
        message: "Face is not registered",
      });
    }

    console.log("✅ Saved embedding found");

    // 4. Send new image to Python
    const formData = new FormData();

    formData.append(
      "image",
      fs.createReadStream(file.path)
    );

    console.log("🐍 Sending new image to Python...");

    const pythonResponse = await axios.post(
      "http://127.0.0.1:5001/generate-embedding",
      formData,
      {
        headers: {
          ...formData.getHeaders(),
        },
        maxBodyLength: Infinity,
      }
    );

    const newEmbedding =
      pythonResponse.data.embedding;

    if (!newEmbedding) {
      return res.status(400).json({
        success: false,
        message: "Could not generate face embedding",
      });
    }

    console.log(
      "🧠 New embedding generated:",
      newEmbedding.length
    );

 console.log("🔍 Comparing embeddings...");

const comparisonResponse = await axios.post(
  "http://127.0.0.1:5001/verify-embedding",
  {
    saved_embedding: savedEmbedding,
    new_embedding: newEmbedding,
  }
);

const comparison = comparisonResponse.data;

console.log("📊 Comparison result:", comparison);

// 6. Check comparison result
if (!comparison.success) {
  return res.status(400).json({
    success: false,
    message: "Face comparison failed",
  });
}

// 7. Face matched
if (comparison.match) {
  return res.status(200).json({
    success: true,
    verified: true,
    message: "Face verified successfully",
    distance: comparison.distance,
    threshold: comparison.threshold,
  });
}

// 8. Face did not match
return res.status(401).json({
  success: false,
  verified: false,
  message: "Face does not match",
  distance: comparison.distance,
  threshold: comparison.threshold,
});

  } catch (error: any) {
    console.log("========== FACE VERIFY ERROR ==========");
    console.log(error.message);
    console.log(error.response?.data);
    console.log("========================================");

    return res.status(500).json({
      success: false,
      message:
        error.response?.data?.message ||
        "Face verification failed",
    });
  }
};