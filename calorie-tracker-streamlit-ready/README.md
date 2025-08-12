
# Calorie Tracker - React (Vite) + Streamlit wrapper

Structure:
- frontend/    <-- Vite React project (run `npm install` && `npm run build` inside this folder)
- streamlit_app.py <-- Streamlit app that embeds the built frontend (dist/index.html)

## How to use locally
1. cd frontend
2. npm install
3. npm run build
4. cd ..
5. pip install -r requirements.txt
6. streamlit run streamlit_app.py

## Deploy to Streamlit Cloud
1. Push this repository to GitHub (include frontend/dist after build, or ensure CI builds)
2. On Streamlit Cloud, connect your repo and set main file = `streamlit_app.py`
3. Deploy — Streamlit will serve and embed the React app if `frontend/dist/index.html` is present.
