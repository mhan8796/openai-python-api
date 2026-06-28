# OpenAI Python API

A small Python project that calls the OpenAI API from the command line and from
a Flask backend with a React frontend.

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

Edit `.env` and set `OPENAI_API_KEY`.

## Run

```bash
python main.py "Write a one-sentence greeting for a Python app."
```

You can also set a different model:

```bash
OPENAI_MODEL=gpt-5.2 python main.py "Explain Flask in one sentence."
```

## Run The Web App

```bash
flask --app app run --port 5002
```

Then open http://127.0.0.1:5002.
