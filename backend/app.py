from flask import Flask, request, jsonify, render_template
import os
import google.generativeai as genai
from flask_cors import CORS # Import CORS
from config import GEMINI_API_KEY # Import the API key from config.py

app = Flask(__name__)
CORS(app) # Enable CORS for all origins on all routes

# Configure Gemini API
genai.configure(api_key=GEMINI_API_KEY)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/analyze')
def analyze():
    return render_template('analysis.html')

@app.route('/contact')
def contact():
    return render_template('contact.html')

@app.route('/login')
def login():
    return render_template('login.html')

@app.route('/signup')
def signup():
    return render_template('signup.html')

@app.route('/analyze', methods=['POST'])
def analyze_document():
    data = request.json
    input_type = data.get('inputType')
    content = data.get('content')
    profession = data.get('profession')
    concerns = data.get('concerns')

    if not input_type or not content:
        return jsonify({"error": "Missing inputType or content"}), 400

    # Placeholder for Gemini API integration
    # In a real application, you would send 'content', 'profession', and 'concerns'
    # to the Gemini API for analysis.
    try:
        model = genai.GenerativeModel('gemini-2.0-flash')
        prompt = f"Analyze the following document for a {profession} with concerns about {concerns}:\n\n{content}\n\nProvide a concise summary of potential risks, unfair terms, and hidden clauses. Format the response as a conversational chat."
        response = model.generate_content(prompt)
        analysis_result = response.text
    except Exception as e:
        analysis_result = f"Error during analysis: {str(e)}. (Simulated analysis due to error)"


    return jsonify({"analysis": analysis_result})

if __name__ == '__main__':
    app.run(debug=False)