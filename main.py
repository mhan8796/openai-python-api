import os
import sys

from openai import OpenAI


def load_env_file(path=".env"):
    if not os.path.exists(path):
        return

    with open(path, "r", encoding="utf-8") as env_file:
        for line in env_file:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue

            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


def get_prompt():
    if len(sys.argv) > 1:
        return " ".join(sys.argv[1:])

    return input("Ask ChatGPT: ").strip()


def main():
    load_env_file()

    if not os.environ.get("OPENAI_API_KEY"):
        print("Missing OPENAI_API_KEY. Add it to .env or export it first.")
        raise SystemExit(1)

    prompt = get_prompt()
    if not prompt:
        print("Please provide a prompt.")
        raise SystemExit(1)

    client = OpenAI()
    model = os.environ.get("OPENAI_MODEL", "gpt-5.2")

    response = client.responses.create(
        model=model,
        input=prompt,
    )

    print(response.output_text)


if __name__ == "__main__":
    main()
