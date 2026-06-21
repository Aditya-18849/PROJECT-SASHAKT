from flask import Flask, request, jsonify
# import fasttext  <-- Remove or comment this line out!

app = Flask(__name__)

def mock_fasttext_predict(text):
    text_lower = text.lower()
    
    if any(word in text_lower for word in ['water', 'leak', 'paani', 'sewage', 'jal']):
        return "__label__DJB", 0.92  # Delhi Jal Board
    elif any(word in text_lower for word in ['garbage', 'waste', 'kachra', 'dump']):
        return "__label__MCD", 0.88  # Municipal Corporation of Delhi
    elif any(word in text_lower for word in ['road', 'pothole', 'street', 'light']):
        return "__label__PWD", 0.85  # Public Works Department
    else:
        return "__label__UNKNOWN", 0.40

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    text = data.get('text', '')
    
    if not text:
        return jsonify({'error': 'No text provided'}), 400
        
    label, confidence = mock_fasttext_predict(text)
    
    return jsonify({
        'department_code': label.replace('__label__', ''),
        'confidence_score': confidence
    })

if __name__ == '__main__':
    app.run(port=8000)