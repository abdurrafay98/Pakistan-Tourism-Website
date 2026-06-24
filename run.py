from flask import Flask, jsonify, request
from flask_cors import CORS
from google import genai
from dotenv import load_dotenv
import mysql.connector
import os
import bcrypt
import secrets
from datetime import datetime, timedelta
import json

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# ─────────────────────────────────────────────
#  DATABASE CONNECTION
# ─────────────────────────────────────────────

def get_db():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST", "localhost"),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", ""),
        database=os.getenv("DB_NAME", "tourism_db"),
        charset="utf8mb4"
    )

def query(sql, params=(), one=False, commit=False):
    """Execute a query and return results."""
    db = get_db()
    cursor = db.cursor(dictionary=True)
    try:
        cursor.execute(sql, params)
        if commit:
            db.commit()
            return cursor.lastrowid
        if one:
            return cursor.fetchone()
        return cursor.fetchall()
    finally:
        cursor.close()
        db.close()

# ─────────────────────────────────────────────
#  GEMINI AI
# ─────────────────────────────────────────────

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

# ─────────────────────────────────────────────
#  HEALTH CHECK
# ─────────────────────────────────────────────

@app.route("/")
def home():
    return jsonify({"status": "success", "message": "TravelPakistan Backend Running!"})

@app.route("/api/hello")
def hello():
    return jsonify({"message": "Hello from Flask Backend!"})

# ─────────────────────────────────────────────
#  AUTH – SIGN UP
# ─────────────────────────────────────────────

@app.route("/api/auth/signup", methods=["POST"])
def signup():
    data = request.get_json()
    full_name = data.get("full_name", "").strip()
    email     = data.get("email", "").strip().lower()
    password  = data.get("password", "")
    phone     = data.get("phone", "").strip()

    if not full_name or not email or not password:
        return jsonify({"error": "Name, email and password are required"}), 400

    existing = query("SELECT user_id FROM users WHERE email = %s", (email,), one=True)
    if existing:
        return jsonify({"error": "Email already registered"}), 409

    hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()
    user_id = query(
        "INSERT INTO users (full_name, email, password_hash, phone) VALUES (%s,%s,%s,%s)",
        (full_name, email, hashed, phone or None),
        commit=True
    )
    return jsonify({"message": "Account created successfully", "user_id": user_id}), 201


# ─────────────────────────────────────────────
#  AUTH – SIGN IN
# ─────────────────────────────────────────────

@app.route("/api/auth/signin", methods=["POST"])
def signin():
    data     = request.get_json()
    email    = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400

    user = query(
        "SELECT user_id, full_name, email, password_hash, role FROM users WHERE email=%s AND is_active=1",
        (email,), one=True
    )
    if not user or not bcrypt.checkpw(password.encode(), user["password_hash"].encode()):
        return jsonify({"error": "Invalid email or password"}), 401

    # Return a simple session token (in production use JWT)
    token = secrets.token_hex(32)
    return jsonify({
        "message": "Login successful",
        "user": {
            "user_id":   user["user_id"],
            "full_name": user["full_name"],
            "email":     user["email"],
            "role":      user["role"]
        },
        "token": token
    })

# ─────────────────────────────────────────────
#  DESTINATIONS
# ─────────────────────────────────────────────

@app.route("/api/destinations")
def get_destinations():
    featured = request.args.get("featured")
    if featured:
        rows = query(
            """SELECT d.destination_id AS id, d.name, d.city, d.description,
                      d.best_time, d.cover_image, c.name AS country
               FROM destinations d
               JOIN countries c ON c.country_id = d.country_id
               WHERE d.is_featured=1 AND d.is_active=1
               ORDER BY d.destination_id""")
    else:
        rows = query(
            """SELECT d.destination_id AS id, d.name, d.city, d.description,
                      d.best_time, d.cover_image, c.name AS country
               FROM destinations d
               JOIN countries c ON c.country_id = d.country_id
               WHERE d.is_active=1
               ORDER BY d.destination_id""")
    return jsonify(rows)


@app.route("/api/destinations/<int:dest_id>")
def get_destination(dest_id):
    row = query(
        """SELECT d.*, c.name AS country
           FROM destinations d JOIN countries c ON c.country_id=d.country_id
           WHERE d.destination_id=%s""",
        (dest_id,), one=True
    )
    if not row:
        return jsonify({"error": "Not found"}), 404
    return jsonify(row)

# ─────────────────────────────────────────────
#  HOTELS
# ─────────────────────────────────────────────

@app.route("/api/hotels")
def get_hotels():
    dest = request.args.get("destination_id")
    if dest:
        rows = query(
            """SELECT h.hotel_id AS id, h.name, h.address, h.star_rating,
                      h.cover_image, h.phone, h.email,
                      d.name AS destination, d.city
               FROM hotels h
               JOIN destinations d ON d.destination_id=h.destination_id
               WHERE h.destination_id=%s AND h.is_active=1""",
            (dest,)
        )
    else:
        rows = query(
            """SELECT h.hotel_id AS id, h.name, h.address, h.star_rating,
                      h.cover_image, h.phone, h.email,
                      d.name AS destination, d.city
               FROM hotels h
               JOIN destinations d ON d.destination_id=h.destination_id
               WHERE h.is_active=1
               ORDER BY h.hotel_id""")
    return jsonify(rows)


@app.route("/api/hotels/<int:hotel_id>/rooms")
def get_rooms(hotel_id):
    rooms = query(
        """SELECT * FROM room_types WHERE hotel_id=%s AND is_available=1""",
        (hotel_id,)
    )
    return jsonify(rooms)


@app.route("/api/hotels/book", methods=["POST"])
def book_hotel():
    data = request.get_json()
    required = ["user_name", "user_email", "user_phone",
                "hotel_name", "check_in", "check_out",
                "guests", "rooms", "price_per_night"]
    for field in required:
        if not data.get(field):
            return jsonify({"error": f"{field} is required"}), 400

    check_in  = datetime.strptime(data["check_in"],  "%Y-%m-%d").date()
    check_out = datetime.strptime(data["check_out"], "%Y-%m-%d").date()
    nights    = (check_out - check_in).days
    if nights < 1:
        return jsonify({"error": "Check-out must be after check-in"}), 400

    price_per_night = float(data["price_per_night"])
    total           = nights * price_per_night * int(data["rooms"])

    # Find or create guest user
    user = query("SELECT user_id FROM users WHERE email=%s", (data["user_email"],), one=True)
    if not user:
        hashed = bcrypt.hashpw("guest1234".encode(), bcrypt.gensalt()).decode()
        user_id = query(
            "INSERT INTO users (full_name,email,password_hash,phone) VALUES (%s,%s,%s,%s)",
            (data["user_name"], data["user_email"], hashed, data["user_phone"]), commit=True
        )
    else:
        user_id = user["user_id"]

    # Use first available room_type for this hotel (or guest booking without room_type_id)
    # Since frontend hotels are custom, we store in a generic way
    booking_id = query(
        """INSERT INTO hotel_bookings
           (user_id, room_type_id, check_in_date, check_out_date,
            num_adults, num_rooms, total_nights, price_per_night, total_amount, special_requests)
           VALUES (%s, 1, %s, %s, %s, %s, %s, %s, %s, %s)""",
        (user_id, check_in, check_out,
         int(data.get("guests", 1)), int(data["rooms"]),
         nights, price_per_night, total,
         data.get("notes", "")), commit=True
    )

    return jsonify({
        "message": "Hotel booking submitted successfully",
        "booking_id": booking_id,
        "total_amount": total,
        "nights": nights
    }), 201

# ─────────────────────────────────────────────
#  FLIGHTS
# ─────────────────────────────────────────────

@app.route("/api/flights")
def get_flights():
    origin = request.args.get("from")
    dest   = request.args.get("to")
    if origin and dest:
        rows = query(
            """SELECT f.flight_id AS id, al.name AS airline, al.iata_code,
                      ao.city AS origin_city, ao.iata_code AS origin_code,
                      ad.city AS dest_city,   ad.iata_code AS dest_code,
                      f.departure_datetime, f.arrival_datetime,
                      f.duration_minutes, f.class AS seat_class,
                      f.available_seats, f.base_price
               FROM flights f
               JOIN airlines  al ON al.airline_id = f.airline_id
               JOIN airports  ao ON ao.airport_id = f.origin_airport_id
               JOIN airports  ad ON ad.airport_id = f.dest_airport_id
               WHERE ao.city LIKE %s AND ad.city LIKE %s AND f.is_active=1
               ORDER BY f.departure_datetime""",
            (f"%{origin}%", f"%{dest}%")
        )
    else:
        rows = query(
            """SELECT f.flight_id AS id, al.name AS airline, al.iata_code,
                      ao.city AS origin_city, ao.iata_code AS origin_code,
                      ad.city AS dest_city,   ad.iata_code AS dest_code,
                      f.departure_datetime, f.arrival_datetime,
                      f.duration_minutes, f.class AS seat_class,
                      f.available_seats, f.base_price
               FROM flights f
               JOIN airlines  al ON al.airline_id = f.airline_id
               JOIN airports  ao ON ao.airport_id = f.origin_airport_id
               JOIN airports  ad ON ad.airport_id = f.dest_airport_id
               WHERE f.is_active=1
               ORDER BY f.departure_datetime
               LIMIT 20""")
    # Convert datetime objects to strings
    for r in rows:
        for key in ("departure_datetime", "arrival_datetime"):
            if isinstance(r.get(key), datetime):
                r[key] = r[key].isoformat()
    return jsonify(rows)


@app.route("/api/flights/book", methods=["POST"])
def book_flight():
    data = request.get_json()

    required = [
        "user_name",
        "user_email",
        "airline",
        "from_city",
        "to_city",
        "departure_date"
    ]

    for f in required:
        if not data.get(f):
            return jsonify({"error": f"{f} required"}), 400

    user = query(
        "SELECT user_id FROM users WHERE email=%s",
        (data["user_email"],),
        one=True
    )

    if not user:
        user_id = query(
            "INSERT INTO users (full_name,email,password_hash) VALUES (%s,%s,%s)",
            (
                data["user_name"],
                data["user_email"],
                bcrypt.hashpw(b"guest123", bcrypt.gensalt()).decode()
            ),
            commit=True
        )
    else:
        user_id = user["user_id"]

    booking_id = query("""
INSERT INTO flight_bookings
(user_id, flight_id, trip_type, num_adults, num_children, num_infants,
 seat_class, total_amount, airline, from_city, to_city)
VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
""", (
    user_id,
    data["flight_id"],
    data.get("trip_type", "one_way"),
    data["num_adults"],
    data.get("num_children", 0),
    data.get("num_infants", 0),
    data.get("seat_class", "economy"),
    data["total_amount"],
    data.get("airline"),
    data.get("from_city"),
    data.get("to_city")
), commit=True)

    return jsonify({
        "message": "Flight booked successfully",
        "booking_id": booking_id
    }), 201

# ─────────────────────────────────────────────
#  CAR RENTALS
# ─────────────────────────────────────────────

@app.route("/api/cars")
def get_cars():
    dest = request.args.get("destination_id")
    if dest:
        rows = query(
            """SELECT c.car_id AS id, c.make, c.model, c.year, c.color,
                      c.seats, c.transmission, c.fuel_type,
                      c.price_per_day, c.image_url, c.features,
                      cat.name AS category,
                      d.name AS destination
               FROM cars c
               JOIN car_categories cat ON cat.category_id=c.category_id
               JOIN destinations    d   ON d.destination_id=c.destination_id
               WHERE c.destination_id=%s AND c.is_available=1 AND c.is_active=1""",
            (dest,)
        )
    else:
        rows = query(
            """SELECT c.car_id AS id, c.make, c.model, c.year, c.color,
                      c.seats, c.transmission, c.fuel_type,
                      c.price_per_day, c.image_url, c.features,
                      cat.name AS category,
                      d.name AS destination
               FROM cars c
               JOIN car_categories cat ON cat.category_id=c.category_id
               JOIN destinations    d   ON d.destination_id=c.destination_id
               WHERE c.is_available=1 AND c.is_active=1
               ORDER BY c.car_id""")
    return jsonify(rows)

@app.route("/api/cars/book", methods=["POST"])
def book_car():
    data = request.get_json()

    car_id = data.get("car_id")
    if not car_id:
        return jsonify({"error": "car_id required"}), 400

    user = query("SELECT user_id FROM users WHERE email=%s", (data["user_email"],), one=True)

    if not user:
        hashed = bcrypt.hashpw("guest1234".encode(), bcrypt.gensalt()).decode()
        user_id = query(
            "INSERT INTO users (full_name,email,password_hash,phone) VALUES (%s,%s,%s,%s)",
            (data["user_name"], data["user_email"], hashed, data["user_phone"]),
            commit=True
        )
    else:
        user_id = user["user_id"]

    booking_id = query("""
        INSERT INTO car_bookings
        (user_id, car_id, pickup_date, return_date, total_amount)
        VALUES (%s, %s, %s, %s, %s)
    """, (
        user_id,
        car_id,
        data["pickup_date"],
        data["return_date"],
        data.get("price_per_day", 0)
    ), commit=True)

    return jsonify({"message": "Car booked", "booking_id": booking_id}), 201

# ─────────────────────────────────────────────
#  TOUR PACKAGES
# ─────────────────────────────────────────────

@app.route("/api/packages")
def get_packages():
    featured = request.args.get("featured")
    if featured:
        rows = query(
            """SELECT p.package_id AS id, p.title, p.description,
                      p.duration_days, p.price_per_person,
                      p.cover_image, p.includes,
                      d.name AS destination, d.city
               FROM tour_packages p
               JOIN destinations d ON d.destination_id=p.destination_id
               WHERE p.is_featured=1 AND p.is_active=1
               ORDER BY p.package_id""")
    else:
        rows = query(
            """SELECT p.package_id AS id, p.title, p.description,
                      p.duration_days, p.price_per_person,
                      p.cover_image, p.includes,
                      d.name AS destination, d.city
               FROM tour_packages p
               JOIN destinations d ON d.destination_id=p.destination_id
               WHERE p.is_active=1
               ORDER BY p.package_id""")
    return jsonify(rows)


@app.route("/api/packages/book", methods=["POST"])
def book_package():
    data = request.get_json()
    required = ["user_name", "user_email", "user_phone",
                "package_id", "travel_date", "num_adults", "price_per_person"]
    for field in required:
        if not data.get(field):
            return jsonify({"error": f"{field} is required"}), 400

    adults   = int(data["num_adults"])
    children = int(data.get("num_children", 0))
    total    = float(data["price_per_person"]) * adults

    user = query("SELECT user_id FROM users WHERE email=%s", (data["user_email"],), one=True)
    if not user:
        hashed = bcrypt.hashpw("guest1234".encode(), bcrypt.gensalt()).decode()
        user_id = query(
            "INSERT INTO users (full_name,email,password_hash,phone) VALUES (%s,%s,%s,%s)",
            (data["user_name"], data["user_email"], hashed, data["user_phone"]), commit=True
        )
    else:
        user_id = user["user_id"]

    booking_id = query(
        """INSERT INTO package_bookings
           (user_id, package_id, travel_date, num_adults, num_children, total_amount, special_requests)
           VALUES (%s, %s, %s, %s, %s, %s, %s)""",
        (user_id, data["package_id"], data["travel_date"],
         adults, children, total, data.get("notes", "")), commit=True
    )

    return jsonify({
        "message": "Tour package booked successfully",
        "booking_id": booking_id,
        "total_amount": total
    }), 201

# ─────────────────────────────────────────────
#  SERVICES (for Services section)
# ─────────────────────────────────────────────

@app.route("/api/services")
def get_services():
    rows = query(
        "SELECT * FROM services WHERE is_active=1 ORDER BY display_order"
    )
    return jsonify(rows)

# ─────────────────────────────────────────────
#  NEWSLETTER SUBSCRIBE
# ─────────────────────────────────────────────

@app.route("/api/newsletter/subscribe", methods=["POST"])
def subscribe_newsletter():
    data  = request.get_json()
    email = data.get("email", "").strip().lower()
    if not email:
        return jsonify({"error": "Email is required"}), 400

    existing = query(
        "SELECT subscriber_id FROM newsletter_subscribers WHERE email=%s", (email,), one=True
    )
    if existing:
        return jsonify({"message": "Already subscribed!"}), 200

    query(
        "INSERT INTO newsletter_subscribers (email) VALUES (%s)", (email,), commit=True
    )
    return jsonify({"message": "Subscribed successfully!"}), 201

# ─────────────────────────────────────────────
#  CONTACT MESSAGE
# ─────────────────────────────────────────────

@app.route("/api/contact", methods=["POST"])
def contact():
    data    = request.get_json()
    name    = data.get("name", "").strip()
    email   = data.get("email", "").strip().lower()
    subject = data.get("subject", "")
    message = data.get("message", "").strip()

    if not name or not email or not message:
        return jsonify({"error": "Name, email and message are required"}), 400

    query(
        "INSERT INTO contact_messages (name,email,subject,message) VALUES (%s,%s,%s,%s)",
        (name, email, subject, message), commit=True
    )
    return jsonify({"message": "Message sent successfully!"}), 201

# ─────────────────────────────────────────────
#  REVIEWS
# ─────────────────────────────────────────────

@app.route("/api/reviews", methods=["POST"])
def add_review():
    data       = request.get_json()
    user_email = data.get("user_email", "").strip().lower()
    rating     = int(data.get("rating", 5))
    title      = data.get("title", "")
    body       = data.get("body", "")
    hotel_id   = data.get("hotel_id")
    dest_id    = data.get("destination_id")

    if not user_email or not (hotel_id or dest_id):
        return jsonify({"error": "user_email and a target (hotel_id or destination_id) required"}), 400

    user = query("SELECT user_id FROM users WHERE email=%s", (user_email,), one=True)
    if not user:
        return jsonify({"error": "User not found"}), 404

    query(
        "INSERT INTO reviews (user_id,hotel_id,destination_id,rating,title,body) VALUES (%s,%s,%s,%s,%s,%s)",
        (user["user_id"], hotel_id, dest_id, rating, title, body), commit=True
    )
    return jsonify({"message": "Review submitted. It will appear after approval."}), 201


@app.route("/api/reviews")
def get_reviews():
    hotel_id = request.args.get("hotel_id")
    dest_id  = request.args.get("destination_id")
    if hotel_id:
        rows = query(
            """SELECT r.rating, r.title, r.body, u.full_name, r.created_at
               FROM reviews r JOIN users u ON u.user_id=r.user_id
               WHERE r.hotel_id=%s AND r.is_approved=1
               ORDER BY r.created_at DESC LIMIT 10""",
            (hotel_id,)
        )
    elif dest_id:
        rows = query(
            """SELECT r.rating, r.title, r.body, u.full_name, r.created_at
               FROM reviews r JOIN users u ON u.user_id=r.user_id
               WHERE r.destination_id=%s AND r.is_approved=1
               ORDER BY r.created_at DESC LIMIT 10""",
            (dest_id,)
        )
    else:
        rows = []
    for r in rows:
        if isinstance(r.get("created_at"), datetime):
            r["created_at"] = r["created_at"].isoformat()
    return jsonify(rows)

# ─────────────────────────────────────────────
#  GEMINI CHAT
# ─────────────────────────────────────────────



@app.route("/api/chat", methods=["POST"])
def chat():
    try:
        data    = request.get_json()
        message = data.get("message", "")

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=f"""
You are TravelPakistan AI 🇵🇰

RULES:
- Reply like a friendly chatbot (NOT a long article)
- Keep answers SHORT (3–6 lines max)
- Use simple language
- Use bullet points if needed
- Focus on Pakistan tourism
- If user asks unrelated questions, redirect to travel topics

USER QUESTION:
{message}
"""
        )
        return jsonify({"reply": response.text.strip()})

    except Exception as e:
        print("Gemini Error:", e)
        
        return jsonify({"reply": "Sorry, I couldn't process your request right now. Please try again."}), 500
    

# ─────────────────────────────────────────────
#  RUN
# ─────────────────────────────────────────────

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
