# 📝 Text Language Detection (Fullstack)

A **fullstack web application** that detects the language of any given text using a **Naive Bayes ML model**.  
Built with **Flask (Python)** for the backend, **Tailwind CSS** for modern styling, and **JavaScript** for interactive frontend logic.


---
## 📸 Screenshot
![App Screenshot](assets/app_screenshot.png)
---

## 🚀 Features
- 🔍 Detects the language of any input text instantly.
- 📊 Shows a confidence score for the prediction.
- 🎨 Fully responsive design using **Tailwind CSS**.
- 🤖 Powered by a trained **Naive Bayes** model.
- 🌐 Simple and user-friendly interface.

---

## 🛠️ Tech Stack

**Frontend**
- HTML5
- JavaScript (Vanilla)
- [Tailwind CSS](https://tailwindcss.com/) for styling

**Backend**
- Python 3.x
- Flask
- Scikit-learn
- Pickled ML model 

---

## 📂 Project Structure
```
language_detection_fullstack/
├── backend/
│   ├── app.py
│   ├── model/
│   │   ├── countvectorizer.pkl
│   │   └── nb_model.pkl
│   ├── templates/
│   │   └── index.html
│   └── static/
│       ├── css/style.css
│       └── js/app.js
├── requirements.txt
├── .gitignore
└── README.md
```


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/yourusername/language_detection_fullstack.git
cd language_detection_fullstack/backend
```
### 2️⃣ Create a virtual environment
```
python -m venv venv
```
### 3️⃣ Activate the virtual environment
```
venv\Scripts\activate

```
### 4️⃣ Install dependencies
```
pip install -r ../requirements.txt
```
### 5️⃣ Run the Flask server
```
python app.py
```
---
### 💡 Future Improvements
```
🌍 Add translation feature for detected text.
🗣 Integrate text-to-speech for pronunciation.
```