from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/", methods=["POST"])
def on_event():
    event = request.get_json()

    message = event.get("message", {}).get("text", "").lower()
    sender = event.get("message", {}).get("sender", {}).get("displayName", "Someone")

    # Keyword-based rules
    if "hello" in message:
        response_text = f"Hello {sender}! 👋"
    elif "help" in message:
        response_text = "How can I help you today?"
    elif "bye" in message:
        response_text = "Goodbye! Have a great day!"
    else:
        response_text = "I didn't understand that. Try saying 'hello' or 'help'."

    return jsonify({"text": response_text})

@app.route("/", methods=["GET"])
def index():
    return "Google Chat Keyword Bot is running!", 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080)
