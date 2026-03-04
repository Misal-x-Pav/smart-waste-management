from flask import Flask, request, jsonify
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

waste_types = ["Plastic", "Metal", "Glass", "Paper"]

@app.route("/")
def home():
    return "Smart Waste Segregation API Running"

@app.route("/predict", methods=["POST"])
def predict():
    image = request.files.get("image")

    # Temporary prediction (AI model will be added later)
    prediction = random.choice(waste_types)

    return jsonify({
        "prediction": prediction
    })

if __name__ == "__main__":
    app.run(debug=True)