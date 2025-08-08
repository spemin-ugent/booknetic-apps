import os
import json
from flask import Flask, render_template, request, jsonify
from openai import OpenAI

app = Flask(__name__)

# The API key is fetched from environment variables for security
client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/generate', methods=['POST'])
def generate():
    data = request.get_json()
    niche = data.get('niche')
    frequency = data.get('frequency')
    tone = data.get('tone')

    if not all([niche, frequency, tone]):
        return jsonify({"error": "Missing required fields"}), 400

    prompt = f"""
    Generate a 30-day social media calendar for a {niche} business that posts {frequency}.
    The tone should be {tone}.
    The content should include a mix of educational, promotional, and community-building posts.
    Include post type suggestions (e.g., 'Carousel', 'Reel', 'Quote', 'Poll').

    For each post, provide a day number, the post type, and a short content idea.

    Return the response as a JSON object with a single key "calendar" which is an array of post objects.
    Each post object in the array should have three keys: "day", "post_type", and "idea".

    Example format for a single post object:
    {{
        "day": 1,
        "post_type": "Reel",
        "idea": "A day in the life of a {niche} expert with a {tone} tone."
    }}
    """

    try:
        completion = client.chat.completions.create(
            model="gpt-4o",
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": "You are a social media content generation assistant. Your output must be a valid JSON object."},
                {"role": "user", "content": prompt}
            ]
        )

        content = completion.choices[0].message.content
        calendar_data = json.loads(content)

        return jsonify(calendar_data)

    except Exception as e:
        print(f"An error occurred: {e}")
        return jsonify({"error": "Failed to generate content from AI. Please check your API key and try again."}), 500


if __name__ == '__main__':
    app.run(debug=True)
