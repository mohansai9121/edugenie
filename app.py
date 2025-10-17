import os
from boltiotai import openai
from flask import Flask, request, jsonify, render_template
from dotenv import load_dotenv
from flask_cors import CORS

load_dotenv()

openai.api_key = os.getenv("OPENAI_API_KEY")

app = Flask(__name__)
CORS(app)  # Enable CORS for local testing


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate_content():
    data = request.get_json()
    course_title = data.get("courseTitle", "").strip()

    if not course_title:
        return jsonify({"error": "Course title is required."}), 400

    prompt = f"""
    You are an instructional designer. Based on the course title: "{course_title}", generate the following:
    1. Course Objective
    2. Sample Syllabus (3 key topics/modules)
    Ensure all outcomes are measurable and specific.
    """

    try:
        response = openai.chat.completions.create(
            model="gpt-4",
            messages=[{"role": "user", "content": prompt}],
            #max_tokens='400',
            #temperature=0.8,
        )

        content = response["choices"][0]["message"]["content"]
        return jsonify({"generatedContent": content})

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)
