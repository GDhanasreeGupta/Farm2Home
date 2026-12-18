"""
Database connection and schema definitions for FarmToHome.
Designed for SQLite with modular queries ready to be swapped with MySQL connector if needed.
"""

import sqlite3
import os
try:
    from werkzeug.security import generate_password_hash, check_password_hash
except ImportError:
    import hashlib
    def generate_password_hash(password):
        salt = "f2h_salt_"
        return "sha256$" + hashlib.sha256((salt + password).encode()).hexdigest()

    def check_password_hash(hash_val, password):
        salt = "f2h_salt_"
        if hash_val.startswith("sha256$"):
            return hash_val == ("sha256$" + hashlib.sha256((salt + password).encode()).hexdigest())
        return False

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "farmtohome.db")


def get_db_connection():
    """
    Returns an open SQLite database connection with row access as dictionaries.
    To migrate to MySQL, replace this function with pymysql or mysql.connector.
    """
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db():
    """Initializes SQLite tables and seeds demo data if empty."""
    conn = get_db_connection()
    cursor = conn.cursor()

    # 1. Users Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        phone TEXT NOT NULL,
        location TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('Farmer', 'Customer')),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    # 2. Products Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        farmer_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT,
        quantity REAL NOT NULL DEFAULT 0,
        price REAL NOT NULL,
        quality TEXT NOT NULL DEFAULT 'Grade A (Premium)',
        location TEXT NOT NULL,
        is_available INTEGER NOT NULL DEFAULT 1,
        image_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE
    )
    """)

    # 3. Orders Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_id INTEGER NOT NULL,
        delivery_address TEXT NOT NULL,
        customer_phone TEXT NOT NULL,
        total_amount REAL NOT NULL,
        status TEXT NOT NULL DEFAULT 'Order Placed',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE CASCADE
    )
    """)

    # 4. Order Items Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        product_id INTEGER NOT NULL,
        farmer_id INTEGER NOT NULL,
        product_name TEXT NOT NULL,
        quantity REAL NOT NULL,
        price_per_kg REAL NOT NULL,
        total_price REAL NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL,
        FOREIGN KEY (farmer_id) REFERENCES users(id) ON DELETE CASCADE
    )
    """)

    conn.commit()

    # Check if database has users; if not, seed demo accounts and sample products
    cursor.execute("SELECT COUNT(*) as count FROM users")
    user_count = cursor.fetchone()["count"]

    if user_count == 0:
        seed_demo_data(cursor, conn)

    conn.close()


def seed_demo_data(cursor, conn):
    """Populates the database with initial farmers, customers, products, and sample orders for demo."""
    default_password_hash = generate_password_hash("password123")

    # Sample Farmers & Customer
    farmers_data = [
        ("Ramesh Kumar", "ramesh@farmer.com", default_password_hash, "+91 98765 43210", "Nashik, Maharashtra", "Farmer"),
        ("Sunita Devi", "sunita@farmer.com", default_password_hash, "+91 98765 12345", "Kolar, Karnataka", "Farmer"),
        ("Rajesh Patil", "rajesh@farmer.com", default_password_hash, "+91 91234 56780", "Pune, Maharashtra", "Farmer")
    ]
    cursor.executemany("""
        INSERT INTO users (name, email, password_hash, phone, location, role)
        VALUES (?, ?, ?, ?, ?, ?)
    """, farmers_data)

    customer_data = ("Ananya Sharma", "customer@demo.com", default_password_hash, "+91 99887 76655", "Bengaluru, Karnataka", "Customer")
    cursor.execute("""
        INSERT INTO users (name, email, password_hash, phone, location, role)
        VALUES (?, ?, ?, ?, ?, ?)
    """, customer_data)

    conn.commit()

    # Retrieve Farmer IDs
    cursor.execute("SELECT id, name FROM users WHERE role = 'Farmer'")
    farmers = {row["name"]: row["id"] for row in cursor.fetchall()}

    f1 = farmers.get("Ramesh Kumar", 1)
    f2 = farmers.get("Sunita Devi", 2)
    f3 = farmers.get("Rajesh Patil", 3)

    # Sample Products requested by specification:
    # Tomato - ₹30/kg, Onion - ₹35/kg, Potato - ₹28/kg, Carrot - ₹40/kg, Brinjal - ₹32/kg, Spinach - ₹25/kg
    products_data = [
        (f1, "Tomato", "Vegetables", "Fresh, vine-ripened organic red tomatoes harvested this morning with rich antioxidant flavor.", 120.0, 30.0, "Grade A (Organic)", "Nashik, Maharashtra", 1, "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&auto=format&fit=crop&q=80"),
        (f1, "Onion", "Vegetables", "Dry cured pink Nashik onions with pungent aroma, long storage life, and medium-large bulb size.", 250.0, 35.0, "Grade A (Export)", "Nashik, Maharashtra", 1, "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600&auto=format&fit=crop&q=80"),
        (f2, "Potato", "Vegetables", "Freshly dug farm potatoes with thin skin, low sugar, perfect for daily cooking, curries, and roasts.", 300.0, 28.0, "Grade A (Clean)", "Kolar, Karnataka", 1, "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&auto=format&fit=crop&q=80"),
        (f2, "Carrot", "Vegetables", "Sweet, crunchy orange carrots grown in natural humus soil without artificial chemical sprays.", 80.0, 40.0, "Grade A (Organic)", "Kolar, Karnataka", 1, "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop&q=80"),
        (f3, "Brinjal", "Vegetables", "Glossy, tender purple eggplants with minimal seeds, soft flesh, and fresh green calyx.", 65.0, 32.0, "Grade A", "Pune, Maharashtra", 1, "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=600&auto=format&fit=crop&q=80"),
        (f3, "Spinach", "Leafy Greens", "Crisp, iron-packed farm-fresh dark green palak leaves picked at dawn and kept cool.", 45.0, 25.0, "Grade A (Hydro-washed)", "Pune, Maharashtra", 1, "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop&q=80"),
        (f1, "Cauliflower", "Vegetables", "Snow-white compact heads shielded by vibrant green leaves, chemical-residue free.", 70.0, 35.0, "Grade A", "Nashik, Maharashtra", 1, "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=600&auto=format&fit=crop&q=80"),
        (f2, "Green Chilli", "Spices & Herbs", "Spicy, fresh green chillies picked for fiery zest and aromatic depth.", 30.0, 50.0, "Grade A (Hot)", "Kolar, Karnataka", 1, "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=600&auto=format&fit=crop&q=80")
    ]

    cursor.executemany("""
        INSERT INTO products (farmer_id, name, category, description, quantity, price, quality, location, is_available, image_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, products_data)

    conn.commit()

    # Seed one sample completed order for demo tracking
    cursor.execute("SELECT id FROM users WHERE role = 'Customer' LIMIT 1")
    customer_row = cursor.fetchone()
    if customer_row:
        cust_id = customer_row["id"]
        cursor.execute("""
            INSERT INTO orders (customer_id, delivery_address, customer_phone, total_amount, status)
            VALUES (?, ?, ?, ?, ?)
        """, (cust_id, "Flat 402, Green Meadows Residency, Indiranagar, Bengaluru", "+91 99887 76655", 158.0, "Preparing"))
        order_id = cursor.lastrowid

        # Add items to order
        cursor.execute("""
            INSERT INTO order_items (order_id, product_id, farmer_id, product_name, quantity, price_per_kg, total_price)
            VALUES (?, 1, ?, 'Tomato', 2.0, 30.0, 60.0)
        """, (order_id, f1))
        cursor.execute("""
            INSERT INTO order_items (order_id, product_id, farmer_id, product_name, quantity, price_per_kg, total_price)
            VALUES (?, 2, ?, 'Onion', 2.0, 35.0, 70.0)
        """, (order_id, f1))
        cursor.execute("""
            INSERT INTO order_items (order_id, product_id, farmer_id, product_name, quantity, price_per_kg, total_price)
            VALUES (?, 3, ?, 'Potato', 1.0, 28.0, 28.0)
        """, (order_id, f2))
        conn.commit()


if __name__ == "__main__":
    init_db()
    print("Database initialized successfully at:", DB_PATH)
