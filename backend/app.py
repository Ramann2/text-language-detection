from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import joblib
import os
import numpy as np


app = Flask(__name__, template_folder='templates', static_folder='static')
CORS(app) # Needed if frontend hosted on a different origin

# Load Model & Vectorizer
MODEL_DIR = os.path.join(os.path.dirname(__file__), 'model')
CV_PATH = os.path.join(MODEL_DIR, 'countvectorizer.pkl')
MODEL_PATH = os.path.join(MODEL_DIR, 'nb_model.pkl')

cv = joblib.load(CV_PATH)
model = joblib.load(MODEL_PATH)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json(force=True)
    text = data.get('text', '')
    if not isinstance(text, str) or not text.strip():
        return jsonify({'error': 'Empty text'}), 400
    try:
        vec = cv.transform([text])             # use the saved vectorizer
        pred = model.predict(vec)[0]           # predicted label
        confidence = None
        if hasattr(model, 'predict_proba'):
            confidence = float(model.predict_proba(vec).max(axis=1)[0])
        return jsonify({'language': str(pred), 'confidence': confidence})
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    
if __name__ == '__main__':
    # dev server
    app.run(host='0.0.0.0', port=5000, debug=True)   

    