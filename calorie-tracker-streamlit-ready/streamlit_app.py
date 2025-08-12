
import streamlit as st, os, pathlib
st.set_page_config(page_title="Calorie Tracker (React embed)", layout="wide")
st.title("Calorie Tracker — React (embedded)")
build_dir = pathlib.Path(__file__).parent / "frontend" / "dist"
index_file = build_dir / "index.html"
if not index_file.exists():
    st.error("Frontend build not found. Please run 'npm install' and 'npm run build' in the frontend folder, then push the 'dist' folder to the repo.")
else:
    html = index_file.read_text(encoding='utf-8')
    st.components.v1.html(html, scrolling=True, height=900)
