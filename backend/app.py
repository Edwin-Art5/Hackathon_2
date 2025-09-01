from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
from openai import OpenAI

app = Flask(__name__, static_folder='static', static_url_path='/')
CORS(app)

# Add these routes to serve the React frontend:
@app.route('/')
def serve_frontend():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory(app.static_folder, path)

# Initialize OpenAI client
client = None  # Temporarily disable OpenAI
@app.route("/generate_flashcards", methods=["POST"])
def generate_flashcards():
    try:
        # Check if OpenAI client is disabled
        if client is None:
            # Return sample data in the same format as OpenAI response
            sample_flashcards = [
                {"question": "What is the capital of France?", "answer": "Paris"},
                {"question": "What is 2 + 2?", "answer": "4"},
                {"question": "What is the largest planet?", "answer": "Jupiter"},
                {"question": "What language is Flask written in?", "answer": "Python"},
                {"question": "What does API stand for?", "answer": "Application Programming Interface"}
            ]
            # Convert to string format that matches OpenAI response
            flashcards_text = "\n".join([f"Q: {card['question']}\nA: {card['answer']}\n" for card in sample_flashcards])
            return jsonify({"flashcards": flashcards_text})
            
        data = request.json
        notes = data.get("notes", "")

        # Call OpenAI API
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": "You are a helpful study buddy that creates flashcards."},
                {"role": "user", "content": f"Generate 5 flashcards (question & answer) from these notes:\n{notes}"}
            ]
        )

        # Extract the text response
        output_text = response.choices[0].message.content.strip()
        return jsonify({"flashcards": output_text})

    except Exception as e:
        return jsonify({"error": str(e)}), 500
@app.route("/flashcards", methods=["GET"])
def get_flashcards():
    # Placeholder route – later you can connect it to a DB
    sample_flashcards = [
        {"question": "What is AI?", "answer": "Artificial Intelligence"},
        {"question": "What is Flask?", "answer": "A Python web framework"}
    ]
    return jsonify(sample_flashcards)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
