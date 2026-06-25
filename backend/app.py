from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from urllib.parse import urlencode
from urllib.request import urlopen
import json
import os

app = Flask(__name__, static_folder='frontend/dist')
CORS(app)

# Simple in-memory data for demo purposes
INNOVATIONS = [
    {"id": 1, "title": "Soil Health Scanner", "domain": "Agriculture", "state": "KA", "summary": "Portable device measuring NPK and moisture for real-time advisory."},
    {"id": 2, "title": "Farm Drone Mapper", "domain": "Agriculture", "state": "MH", "summary": "Aerial mapping for pests and irrigation planning."},
    {"id": 3, "title": "Millet Snack Line", "domain": "FoodTech", "state": "RJ", "summary": "Low-cost processing line for millet-based snacks."},
]

# Marketplace data to align with frontend/src/data/marketplace.js
MARKETPLACE = [
    {"id": 1, "name": "Drip Irrigation Kit", "price": 4999, "description": "Water-saving kit for 1 acre with filters and emitters."},
    {"id": 2, "name": "Solar Dryer", "price": 14999, "description": "Passive solar dehydrator for fruits and vegetables."},
    {"id": 3, "name": "Cold Storage IoT", "price": 9999, "description": "Sensors and alerts for small cold rooms."},
]

def build_links(text: str) -> dict:
    from urllib.parse import quote_plus
    return {
        "google": f"https://www.google.com/search?q={quote_plus(text + ' price')}",
        "amazon": f"https://www.amazon.in/s?k={quote_plus(text)}",
        "flipkart": f"https://www.flipkart.com/search?q={quote_plus(text)}",
        "jiomart": f"https://www.jiomart.com/catalogsearch/result?q={quote_plus(text)}",
    }

@app.get("/api/innovations")
def get_innovations():
    return jsonify(INNOVATIONS)

@app.get("/api/marketplace")
def get_marketplace():
    return jsonify(MARKETPLACE)

@app.get("/api/marketplace/search")
def marketplace_search():
    q = request.args.get("q", "").strip()
    if not q:
        return jsonify({"error": "Missing required query parameter 'q'"}), 400
    return jsonify({"query": q, "links": build_links(q)})

@app.get("/api/monitor")
def monitor():
    """
    Proxy endpoint that fetches current weather and hourly soil metrics
    from Open-Meteo for the provided latitude and longitude.
    Query params:
      - lat: float
      - lon: float
    """
    lat = request.args.get("lat")
    lon = request.args.get("lon")
    if not lat or not lon:
        return jsonify({"error": "Missing required 'lat' and 'lon' query params"}), 400

    try:
        params = {
            "latitude": lat,
            "longitude": lon,
            "current": "temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m",
            "hourly": "soil_moisture_0_to_7cm,soil_temperature_0cm,precipitation_probability",
            "timezone": "auto",
        }
        url = f"https://api.open-meteo.com/v1/forecast?{urlencode(params)}"
        with urlopen(url, timeout=10) as resp:
            raw = resp.read()
        data = json.loads(raw)

        current = data.get("current") or {}
        hourly = data.get("hourly") or {}
        soil_m = (hourly.get("soil_moisture_0_to_7cm") or [None])[0]
        soil_t = (hourly.get("soil_temperature_0cm") or [None])[0]
        precip_p = (hourly.get("precipitation_probability") or [None])[0]

        payload = {
            "temperature": current.get("temperature_2m"),
            "humidity": current.get("relative_humidity_2m"),
            "precipitation": current.get("precipitation"),
            "wind": current.get("wind_speed_10m"),
            "precipProb": precip_p,
            "soil": {
                "moisture": soil_m,
                "temperature": soil_t,
            },
        }
        return jsonify(payload)
    except Exception as e:
        return jsonify({"error": str(e)}), 502

@app.get("/api/health")
def health():
    return {"status": "ok"}

# Convenience routes so hitting the root in dev doesn't 404
@app.get("/")
def root():
    # If a frontend build exists, serve it at root to mirror the frontend output in production
    index_path = _dist_path('index.html')
    if os.path.isfile(index_path):
        return send_from_directory(FRONTEND_DIST, 'index.html')
    # Fallback JSON for development when no build is present
    return {
        "message": "Flask backend is running",
        "endpoints": [
            "/api/health",
            "/api/innovations",
            "/api/marketplace",
            "/api/marketplace/search?q={item}",
        ],
        "tip": "Run `npm run build` in frontend/ to serve the React app here."
    }

@app.get("/favicon.ico")
def favicon():
    # Return empty 204 to avoid 404 spam in logs
    return ("", 204)

# ===== Static Frontend Serving (Production) =====
# When you run `npm run build` in frontend/, output goes to frontend/dist.
# These routes serve those files so the Flask app can host the React UI.
FRONTEND_DIST = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'frontend', 'dist'))

def _dist_path(*parts):
    return os.path.join(FRONTEND_DIST, *parts)

@app.get('/assets/<path:filename>')
def serve_assets(filename):
    # Serve static assets generated by Vite
    path = _dist_path('assets')
    if os.path.isdir(path):
        return send_from_directory(path, filename)
    return ("", 404)

@app.get('/index.html')
def serve_index_html():
    index_path = _dist_path('index.html')
    if os.path.isfile(index_path):
        return send_from_directory(FRONTEND_DIST, 'index.html')
    return jsonify({"error": "Frontend build not found. Run npm run build in frontend/."}), 404

@app.get('/<path:path>')
def spa_fallback(path):
    # Allow API routes to be handled by their own functions
    if path.startswith('api/'):
        return ("", 404)
    # If a real file exists in dist, serve it; otherwise return index.html for SPA routing
    candidate = _dist_path(path)
    if os.path.isfile(candidate):
        # Serve any file directly (e.g., assets, images at root)
        # Determine directory and filename to use send_from_directory
        directory, filename = os.path.split(candidate)
        return send_from_directory(directory, filename)
    index_path = _dist_path('index.html')
    if os.path.isfile(index_path):
        return send_from_directory(FRONTEND_DIST, 'index.html')
    return jsonify({"error": "Frontend build not found. Run npm run build in frontend/."}), 404

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
