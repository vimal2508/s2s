import os
from flhttp://127.0.0.1:5000ask import Flask, jsonify, request, send_from_directory

app = Flask(__name__, static_folder=".", static_url_path="")


def translate_gesture(gesture: str) -> str:
    normalized = (gesture or "hello").strip().lower()

    if "hello" in normalized:
        return "Hello, I am using Sign2Speech."
    if "thanks" in normalized or "thank" in normalized:
        return "Thank you very much."
    if "help" in normalized:
        return "I need help."
    return "I could not recognize that gesture yet."


@app.get("/")
def index():
    return send_from_directory(os.path.dirname(__file__), "index.html")


@app.get("/health")
def health_check():
    return jsonify({"status": "ok"})


@app.post("/api/translate")
def translate():
    data = request.get_json(silent=True) or {}
    gesture = data.get("gesture", "hello")
    text_output = translate_gesture(str(gesture))
    return jsonify({"success": True, "textOutput": text_output})


@app.route("/<path:filename>")
def serve_static(filename: str):
    return send_from_directory(os.path.dirname(__file__), filename)


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
