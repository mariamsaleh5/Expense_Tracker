from flask import Flask, request, jsonify
from deepface import DeepFace
import os
import uuid

app = Flask(__name__)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.route("/")
def home():
    return {
        "success": True,
        "message": "Face service is running"
    }


@app.route("/generate-embedding", methods=["POST"])
def generate_embedding():

    if "image" not in request.files:
        return jsonify({
            "success": False,
            "message": "No image provided"
        }), 400

    image = request.files["image"]

    filename = f"{uuid.uuid4()}.jpg"
    image_path = os.path.join(UPLOAD_FOLDER, filename)

    image.save(image_path)

    try:
        result = DeepFace.represent(
            img_path=image_path,
            model_name="Facenet512",
            detector_backend="retinaface",
            enforce_detection=True
        )

        embedding = result[0]["embedding"]

        return jsonify({
            "success": True,
            "embedding": embedding
        })

    except Exception as error:

        return jsonify({
            "success": False,
            "message": str(error)
        }), 400

    finally:
        if os.path.exists(image_path):
            os.remove(image_path)


@app.route("/verify-embedding", methods=["POST"])
def verify_embedding():

    try:
        data = request.get_json()

        saved_embedding = data.get("saved_embedding")
        new_embedding = data.get("new_embedding")

        if not saved_embedding or not new_embedding:
            return jsonify({
                "success": False,
                "message": "Both embeddings are required"
            }), 400

        # Calculate cosine distance
        import numpy as np

        saved = np.array(saved_embedding)
        new = np.array(new_embedding)

        cosine_similarity = np.dot(saved, new) / (
            np.linalg.norm(saved) * np.linalg.norm(new)
        )

        cosine_distance = 1 - cosine_similarity

        # Initial threshold
        threshold = 0.4  # You can adjust this value based on your requirements

        match = cosine_distance <= threshold

        return jsonify({
            "success": True,
            "cosine_similarity": float(cosine_similarity),
            "distance": float(cosine_distance),
            "threshold": threshold,
            "match": bool(match)
        })

    except Exception as error:

        return jsonify({
            "success": False,
            "message": str(error)
        }), 500
if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5001
    )