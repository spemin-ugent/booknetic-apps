import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import openai
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Get OpenAI API key from environment variables
openai.api_key = os.getenv("OPENAI_API_KEY")

@app.route('/repurpose', methods=['POST'])
def repurpose_content():
    data = request.json
    content = data.get('content')
    platforms = data.get('platforms', [])
    tone = data.get('tone', 'neutral')

    if not content:
        return jsonify({"error": "Content is required"}), 400

    if not platforms:
        return jsonify({"error": "At least one platform must be selected"}), 400

    if not openai.api_key or openai.api_key == "YOUR_OPENAI_API_KEY_HERE":
        return jsonify({"error": "OpenAI API key is not configured. Please set it in the .env file."}), 500


    repurposed_content = {}

    for platform in platforms:
        try:
            prompt = f"Repurpose the following content for {platform} in a {tone} voice. Make sure it fits the typical format and style of {platform} posts. Include relevant hashtags, hooks, or CTAs if applicable.\n\nOriginal Content:\n{content}"

            # Using the chat completions endpoint
            response = openai.ChatCompletion.create(
                model="gpt-4o",
                messages=[
                    {"role": "system", "content": "You are a helpful assistant that repurposes content for social media."},
                    {"role": "user", "content": prompt}
                ]
            )

            repurposed_content[platform] = response.choices[0].message['content'].strip()
        except Exception as e:
            repurposed_content[platform] = f"Error generating content for {platform}: {str(e)}"

    return jsonify(repurposed_content)

if __name__ == '__main__':
    app.run(debug=True)
