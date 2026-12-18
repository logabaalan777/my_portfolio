from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/submitForm', methods=['POST'])
def submit_form():
    form_data = request.json
    name = form_data.get('name')
    email = form_data.get('email')
    message = form_data.get('message')

    if not (name and email and message):
        return jsonify({"error": "Invalid form submission"}), 400

    return jsonify({"message": f"Thanks {name}, I will shortly connect with you!"}), 200

if __name__ == '__main__':
    app.run(debug=True)
