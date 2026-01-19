@echo off
echo Starting Local Web Server...
echo Open your browser to: http://localhost:8000/standalone.html
python -m http.server 8000
pause
