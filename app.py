import os

from flask import Flask, jsonify, render_template, request
from openai import OpenAI
from openai import APIError, AuthenticationError, BadRequestError, RateLimitError

from main import load_env_file

load_env_file()

app = Flask(__name__)
client = OpenAI()


@app.get("/")
def index():
    return render_template("index.html")


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = (data.get("message") or "").strip()

    if not os.environ.get("OPENAI_API_KEY"):
        return jsonify({"error": "Missing OPENAI_API_KEY in .env."}), 500

    if not message:
        return jsonify({"error": "Please enter a message."}), 400

    try:
        response = client.responses.create(
            model=os.environ.get("OPENAI_MODEL", "gpt-5.2"),
            instructions="You are a helpful assistant. Keep replies concise and friendly.",
            input=message,
        )
    except AuthenticationError:
        return jsonify({"error": "OpenAI authentication failed. Check your API key."}), 401
    except RateLimitError:
        return jsonify({"error": "OpenAI quota or rate limit reached."}), 429
    except BadRequestError as error:
        return jsonify({"error": error.message}), 400
    except APIError:
        return jsonify({"error": "OpenAI API error. Please try again."}), 502

    return jsonify({"reply": response.output_text})
