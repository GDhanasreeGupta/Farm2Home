"""
FarmToHome - Direct Farmer-to-Customer Marketplace
Main Flask Application
"""

import os
from functools import wraps
from flask import (
    Flask, render_template, request, redirect, url_for,
    session, flash, jsonify
)
from database import (
    init_db, get_db_connection,
    generate_password_hash, check_password_hash
)

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "farmtohome_dev_hackathon_key_2026")

# Automatically initialize SQLite database on application start
with app.app_context():
    init_db()


# -------------------------------------------------------------------
# Authentication Helpers & Decorators
# -------------------------------------------------------------------

def get_current_user():
    """Returns the logged-in user record as a dict or None."""
    user_id = session.get("user_id")
    if not user_id:
        return None
    conn = get_db_connection()
    user = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
    conn.close()
    return user


def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if "user_id" not in session:
            flash("Please sign in to access this page.", "warning")
            return redirect(url_for("login", next=request.url))
        return f(*args, **kwargs)
    return decorated_function


def farmer_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if "user_id" not in session:
            flash("Please log in as a Farmer to access the farmer dashboard.", "warning")
            return redirect(url_for("login", next=request.url))
        if session.get("user_role") != "Farmer":
            flash("Access denied. Only registered farmers can manage products and farm orders.", "danger")
            return redirect(url_for("home"))
        return f(*args, **kwargs)
    return decorated_function


def customer_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if "user_id" not in session:
            flash("Please log in as a Customer to continue checkout.", "warning")
            return redirect(url_for("login", next=request.url))
        if session.get("user_role") != "Customer":
            flash("Farmers cannot place customer orders. Please log in with a customer account.", "warning")
            return redirect(url_for("farmer_dashboard"))
        return f(*args, **kwargs)
    return decorated_function


@app.context_processor
def inject_global_vars():
    """Injects user state and cart counts into all Jinja templates."""
    user = get_current_user()
    cart = session.get("cart", {})
    cart_item_count = sum(item.get("quantity", 0) for item in cart.values())
    return {
        "current_user": user,
        "cart_item_count": cart_item_count,
        "app_name": "FarmToHome"
    }


# -------------------------------------------------------------------
# 1. HOME & MARKETPLACE ROUTES
# -------------------------------------------------------------------

@app.route("/")
def home():
    """Landing page with Hero, Mission, How It Works, and Fresh Produce highlights."""
    conn = get_db_connection()
    featured_products = conn.execute("""
        SELECT p.*, u.name as farmer_name, u.location as farmer_location
        FROM products p
        JOIN users u ON p.farmer_id = u.id
        WHERE p.is_available = 1 AND p.quantity > 0
        ORDER BY p.id DESC LIMIT 6
    """).fetchall()

    farmers = conn.execute("""
        SELECT u.id, u.name, u.location, COUNT(p.id) as product_count
        FROM users u
        LEFT JOIN products p ON u.id = p.farmer_id
        WHERE u.role = 'Farmer'
        GROUP BY u.id
        LIMIT 3
    """).fetchall()

    conn.close()
    return render_template("index.html", products=featured_products, farmers=farmers)


@app.route("/products")
def products():
    """Browse products with search, category filtering, location filtering, and sorting."""
    search_query = request.args.get("q", "").strip()
    category = request.args.get("category", "").strip()
    location = request.args.get("location", "").strip()
    sort = request.args.get("sort", "newest")

    query = """
        SELECT p.*, u.name as farmer_name, u.phone as farmer_phone
        FROM products p
        JOIN users u ON p.farmer_id = u.id
        WHERE p.is_available = 1
    """
    params = []

    if search_query:
        query += " AND (p.name LIKE ? OR p.description LIKE ? OR p.category LIKE ?)"
        params.extend([f"%{search_query}%", f"%{search_query}%", f"%{search_query}%"])

    if category and category != "All":
        query += " AND p.category = ?"
        params.append(category)

    if location and location != "All":
        query += " AND p.location LIKE ?"
        params.append(f"%{location}%")

    if sort == "price_asc":
        query += " ORDER BY p.price ASC"
    elif sort == "price_desc":
        query += " ORDER BY p.price DESC"
    else:
        query += " ORDER BY p.id DESC"

    conn = get_db_connection()
    product_list = conn.execute(query, params).fetchall()

    categories = [row["category"] for row in conn.execute("SELECT DISTINCT category FROM products").fetchall()]
    locations = [row["location"] for row in conn.execute("SELECT DISTINCT location FROM products").fetchall()]
    conn.close()

    return render_template(
        "products.html",
        products=product_list,
        categories=categories,
        locations=locations,
        current_category=category,
        current_location=location,
        current_sort=sort,
        search_query=search_query
    )


@app.route("/product/<int:product_id>")
def product_details(product_id):
    """Detailed view for a single agricultural product."""
    conn = get_db_connection()
    product = conn.execute("""
        SELECT p.*, u.name as farmer_name, u.phone as farmer_phone, u.location as farmer_address
        FROM products p
        JOIN users u ON p.farmer_id = u.id
        WHERE p.id = ?
    """, (product_id,)).fetchone()

    if not product:
        conn.close()
        flash("Product not found or has been removed.", "danger")
        return redirect(url_for("products"))

    # Related items in same category
    related = conn.execute("""
        SELECT p.*, u.name as farmer_name
        FROM products p
        JOIN users u ON p.farmer_id = u.id
        WHERE p.category = ? AND p.id != ? AND p.is_available = 1
        LIMIT 3
    """, (product["category"], product_id)).fetchall()

    conn.close()
    return render_template("product_details.html", product=product, related_products=related)


# -------------------------------------------------------------------
# 2. USER AUTHENTICATION (REGISTER / LOGIN / LOGOUT)
# -------------------------------------------------------------------

@app.route("/register", methods=["GET", "POST"])
def register():
    """Registers a new Farmer or Customer into SQLite database."""
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        email = request.form.get("email", "").strip().lower()
        password = request.form.get("password", "")
        phone = request.form.get("phone", "").strip()
        location = request.form.get("location", "").strip()
        role = request.form.get("role", "Customer")

        if not all([name, email, password, phone, location, role]):
            flash("All fields are required. Please complete the registration form.", "danger")
            return render_template("register.html")

        if role not in ["Farmer", "Customer"]:
            flash("Invalid role selected. Must be either Farmer or Customer.", "danger")
            return render_template("register.html")

        conn = get_db_connection()
        existing = conn.execute("SELECT id FROM users WHERE email = ?", (email,)).fetchone()
        if existing:
            conn.close()
            flash("An account with this email already exists. Please login.", "warning")
            return redirect(url_for("login"))

        password_hash = generate_password_hash(password)
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO users (name, email, password_hash, phone, location, role)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (name, email, password_hash, phone, location, role))
        conn.commit()
        user_id = cursor.lastrowid
        conn.close()

        flash(f"Account registered successfully as a {role}! You can now login.", "success")
        return redirect(url_for("login"))

    return render_template("register.html")


@app.route("/login", methods=["GET", "POST"])
def login():
    """Authenticates user with session management."""
    if request.method == "POST":
        email = request.form.get("email", "").strip().lower()
        password = request.form.get("password", "")

        if not email or not password:
            flash("Email and password are both required.", "danger")
            return render_template("login.html")

        conn = get_db_connection()
        user = conn.execute("SELECT * FROM users WHERE email = ?", (email,)).fetchone()
        conn.close()

        if not user or not check_password_hash(user["password_hash"], password):
            flash("Invalid email or password. Please try again or use demo accounts.", "danger")
            return render_template("login.html")

        # Set Session
        session["user_id"] = user["id"]
        session["user_name"] = user["name"]
        session["user_role"] = user["role"]
        session["user_email"] = user["email"]

        flash(f"Welcome back, {user['name']}!", "success")

        next_url = request.args.get("next")
        if next_url:
            return redirect(next_url)

        if user["role"] == "Farmer":
            return redirect(url_for("farmer_dashboard"))
        else:
            return redirect(url_for("customer_dashboard"))

    return render_template("login.html")


@app.route("/logout")
def logout():
    """Clears user session."""
    session.pop("user_id", None)
    session.pop("user_name", None)
    session.pop("user_role", None)
    session.pop("user_email", None)
    flash("You have been signed out safely.", "info")
    return redirect(url_for("home"))


# -------------------------------------------------------------------
# 3. FARMER DASHBOARD & PRODUCE MANAGEMENT
# -------------------------------------------------------------------

@app.route("/farmer")
@farmer_required
def farmer_dashboard():
    """Farmer control panel with inventory stats, products list, and customer orders."""
    farmer_id = session["user_id"]
    conn = get_db_connection()

    # Metrics
    my_products = conn.execute("""
        SELECT * FROM products WHERE farmer_id = ? ORDER BY id DESC
    """, (farmer_id,)).fetchall()

    total_products = len(my_products)
    available_products = sum(1 for p in my_products if p["is_available"] == 1 and p["quantity"] > 0)

    # Orders for this farmer's products
    orders_query = """
        SELECT oi.id as item_id, oi.order_id, oi.product_name, oi.quantity, oi.price_per_kg, oi.total_price,
               o.status as order_status, o.created_at, o.delivery_address, o.customer_phone,
               u.name as customer_name
        FROM order_items oi
        JOIN orders o ON oi.order_id = o.id
        JOIN users u ON o.customer_id = u.id
        WHERE oi.farmer_id = ?
        ORDER BY o.id DESC
    """
    farmer_orders = conn.execute(orders_query, (farmer_id,)).fetchall()

    total_orders_count = len(farmer_orders)
    total_sales = sum(item["total_price"] for item in farmer_orders)

    conn.close()

    return render_template(
        "farmer.html",
        products=my_products,
        orders=farmer_orders,
        total_products=total_products,
        available_products=available_products,
        total_orders=total_orders_count,
        total_sales=total_sales
    )


@app.route("/farmer/add-product", methods=["GET", "POST"])
@farmer_required
def add_product():
    """Allows farmers to list new harvest produce with quality grade and pricing."""
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        category = request.form.get("category", "Vegetables").strip()
        description = request.form.get("description", "").strip()
        quantity = request.form.get("quantity", "0").strip()
        price = request.form.get("price", "0").strip()
        quality = request.form.get("quality", "Grade A (Organic)").strip()
        location = request.form.get("location", "").strip()
        image_url = request.form.get("image_url", "").strip()

        if not name or not quantity or not price:
            flash("Product name, quantity, and price per kg are required.", "danger")
            return render_template("add_product.html")

        try:
            qty_float = float(quantity)
            price_float = float(price)
            if qty_float <= 0 or price_float <= 0:
                raise ValueError()
        except ValueError:
            flash("Quantity and Price must be positive numeric values.", "danger")
            return render_template("add_product.html")

        if not location:
            # Fallback to farmer's account location
            user = get_current_user()
            location = user["location"] if user else "Local Farm"

        if not image_url:
            # Default fresh produce placeholder
            image_url = "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&auto=format&fit=crop&q=80"

        conn = get_db_connection()
        conn.execute("""
            INSERT INTO products (farmer_id, name, category, description, quantity, price, quality, location, is_available, image_url)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?)
        """, (session["user_id"], name, category, description, qty_float, price_float, quality, location, image_url))
        conn.commit()
        conn.close()

        flash(f"'{name}' listed successfully! Customers can now order your produce.", "success")
        return redirect(url_for("farmer_dashboard"))

    return render_template("add_product.html")


@app.route("/farmer/order/<int:order_id>/status", methods=["POST"])
@farmer_required
def update_order_status(order_id):
    """Updates order status: Order Placed -> Confirmed -> Preparing -> Out for Delivery -> Delivered."""
    new_status = request.form.get("status")
    allowed_statuses = ["Order Placed", "Confirmed", "Preparing", "Out for Delivery", "Delivered"]

    if new_status not in allowed_statuses:
        flash("Invalid status update requested.", "danger")
        return redirect(url_for("farmer_dashboard"))

    conn = get_db_connection()
    # Ensure this farmer actually owns items in this order
    item = conn.execute("""
        SELECT id FROM order_items WHERE order_id = ? AND farmer_id = ?
    """, (order_id, session["user_id"])).fetchone()

    if not item:
        conn.close()
        flash("Unauthorized: You can only update orders for your own produce.", "danger")
        return redirect(url_for("farmer_dashboard"))

    conn.execute("UPDATE orders SET status = ? WHERE id = ?", (new_status, order_id))
    conn.commit()
    conn.close()

    flash(f"Order #{order_id} status updated to '{new_status}'.", "success")
    return redirect(url_for("farmer_dashboard"))


# -------------------------------------------------------------------
# 4. SHOPPING CART & CHECKOUT
# -------------------------------------------------------------------

@app.route("/cart")
def cart():
    """Displays user's current shopping cart with itemized subtotal."""
    cart_data = session.get("cart", {})
    cart_items = []
    subtotal = 0.0

    conn = get_db_connection()
    for product_id_str, item_info in cart_data.items():
        p_id = int(product_id_str)
        product = conn.execute("SELECT * FROM products WHERE id = ?", (p_id,)).fetchone()
        if product:
            qty = item_info.get("quantity", 1)
            item_total = product["price"] * qty
            subtotal += item_total
            cart_items.append({
                "product_id": p_id,
                "name": product["name"],
                "category": product["category"],
                "price": product["price"],
                "image_url": product["image_url"],
                "available_quantity": product["quantity"],
                "quantity": qty,
                "total": item_total
            })
    conn.close()

    delivery_charge = 0.0 if (subtotal >= 150.0 or subtotal == 0) else 25.0
    total = subtotal + delivery_charge

    return render_template(
        "cart.html",
        cart_items=cart_items,
        subtotal=subtotal,
        delivery_charge=delivery_charge,
        total=total
    )


@app.route("/cart/add", methods=["POST"])
def add_to_cart():
    """Adds a product to the session cart."""
    product_id = request.form.get("product_id")
    quantity_str = request.form.get("quantity", "1")

    try:
        p_id = int(product_id)
        qty = max(1, int(quantity_str))
    except (TypeError, ValueError):
        flash("Invalid product selection or quantity.", "danger")
        return redirect(url_for("products"))

    conn = get_db_connection()
    product = conn.execute("SELECT * FROM products WHERE id = ? AND is_available = 1", (p_id,)).fetchone()
    conn.close()

    if not product:
        flash("Item is currently unavailable or out of stock.", "danger")
        return redirect(url_for("products"))

    cart = session.get("cart", {})
    p_id_str = str(p_id)

    current_qty = cart.get(p_id_str, {}).get("quantity", 0)
    new_qty = current_qty + qty

    if new_qty > product["quantity"]:
        new_qty = int(product["quantity"])
        flash(f"Added maximum available harvest quantity ({new_qty} kg).", "info")
    else:
        flash(f"Added {qty} kg of {product['name']} to your basket.", "success")

    cart[p_id_str] = {"quantity": new_qty}
    session["cart"] = cart
    session.modified = True

    return redirect(request.referrer or url_for("cart"))


@app.route("/cart/update", methods=["POST"])
def update_cart():
    """Updates quantity or removes item from cart."""
    product_id = request.form.get("product_id")
    action = request.form.get("action")  # 'increase', 'decrease', 'remove'

    cart = session.get("cart", {})
    if product_id in cart:
        if action == "increase":
            cart[product_id]["quantity"] += 1
        elif action == "decrease":
            cart[product_id]["quantity"] -= 1
            if cart[product_id]["quantity"] <= 0:
                cart.pop(product_id, None)
        elif action == "remove":
            cart.pop(product_id, None)

    session["cart"] = cart
    session.modified = True
    return redirect(url_for("cart"))


@app.route("/checkout", methods=["GET", "POST"])
def checkout():
    """Customer checkout page to confirm delivery address and place order."""
    cart_data = session.get("cart", {})
    if not cart_data:
        flash("Your cart is empty. Please add farm produce before checking out.", "warning")
        return redirect(url_for("products"))

    conn = get_db_connection()
    cart_items = []
    subtotal = 0.0

    for product_id_str, item_info in cart_data.items():
        p_id = int(product_id_str)
        product = conn.execute("SELECT * FROM products WHERE id = ?", (p_id,)).fetchone()
        if product:
            qty = item_info.get("quantity", 1)
            item_total = product["price"] * qty
            subtotal += item_total
            cart_items.append({
                "product_id": p_id,
                "farmer_id": product["farmer_id"],
                "name": product["name"],
                "price": product["price"],
                "quantity": qty,
                "total": item_total
            })

    delivery_charge = 0.0 if subtotal >= 150.0 else 25.0
    total = subtotal + delivery_charge

    if request.method == "POST":
        customer_name = request.form.get("name", "").strip()
        customer_phone = request.form.get("phone", "").strip()
        delivery_address = request.form.get("address", "").strip()

        if not customer_name or not customer_phone or not delivery_address:
            conn.close()
            flash("Please provide your full delivery address and phone number.", "danger")
            return render_template("cart.html", cart_items=cart_items, subtotal=subtotal, delivery_charge=delivery_charge, total=total, checkout_mode=True)

        customer_id = session.get("user_id")
        if not customer_id:
            # If guest placed order, find or create customer
            guest_user = conn.execute("SELECT id FROM users WHERE role = 'Customer' LIMIT 1").fetchone()
            customer_id = guest_user["id"] if guest_user else 1

        cursor = conn.cursor()
        # 1. Insert into orders table
        cursor.execute("""
            INSERT INTO orders (customer_id, delivery_address, customer_phone, total_amount, status)
            VALUES (?, ?, ?, ?, 'Order Placed')
        """, (customer_id, f"{customer_name}, {delivery_address}", customer_phone, total))
        order_id = cursor.lastrowid

        # 2. Insert order items & reduce stock
        for item in cart_items:
            cursor.execute("""
                INSERT INTO order_items (order_id, product_id, farmer_id, product_name, quantity, price_per_kg, total_price)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (order_id, item["product_id"], item["farmer_id"], item["name"], item["quantity"], item["price"], item["total"]))

            # Decrement inventory
            cursor.execute("""
                UPDATE products
                SET quantity = MAX(0, quantity - ?)
                WHERE id = ?
            """, (item["quantity"], item["product_id"]))

        conn.commit()
        conn.close()

        # Clear cart
        session["cart"] = {}
        session.modified = True

        flash("Order successfully placed directly with the farmers!", "success")
        return redirect(url_for("order_details", order_id=order_id))

    conn.close()
    user = get_current_user()
    return render_template(
        "cart.html",
        cart_items=cart_items,
        subtotal=subtotal,
        delivery_charge=delivery_charge,
        total=total,
        checkout_mode=True,
        user=user
    )


# -------------------------------------------------------------------
# 5. CUSTOMER DASHBOARD & ORDER TRACKING
# -------------------------------------------------------------------

@app.route("/customer")
@customer_required
def customer_dashboard():
    """Customer account hub with active order tracking and fresh harvest recommendations."""
    customer_id = session["user_id"]
    conn = get_db_connection()

    orders = conn.execute("""
        SELECT * FROM orders WHERE customer_id = ? ORDER BY id DESC
    """, (customer_id,)).fetchall()

    recommended = conn.execute("""
        SELECT p.*, u.name as farmer_name
        FROM products p
        JOIN users u ON p.farmer_id = u.id
        WHERE p.is_available = 1 AND p.quantity > 0
        ORDER BY RANDOM() LIMIT 4
    """).fetchall()

    conn.close()
    return render_template("customer.html", orders=orders, products=recommended)


@app.route("/orders")
@login_required
def orders():
    """Order history list for the logged-in customer."""
    customer_id = session["user_id"]
    conn = get_db_connection()
    customer_orders = conn.execute("""
        SELECT * FROM orders WHERE customer_id = ? ORDER BY id DESC
    """, (customer_id,)).fetchall()
    conn.close()
    return render_template("orders.html", orders=customer_orders)


@app.route("/order/<int:order_id>")
def order_details(order_id):
    """Detailed order view with progressive milestone tracking timeline."""
    conn = get_db_connection()
    order = conn.execute("SELECT * FROM orders WHERE id = ?", (order_id,)).fetchone()

    if not order:
        conn.close()
        flash("Order not found.", "danger")
        return redirect(url_for("home"))

    items = conn.execute("""
        SELECT oi.*, u.name as farmer_name, u.phone as farmer_phone, u.location as farmer_location
        FROM order_items oi
        JOIN users u ON oi.farmer_id = u.id
        WHERE oi.order_id = ?
    """, (order_id,)).fetchall()

    conn.close()

    # Timeline status order:
    statuses = ["Order Placed", "Confirmed", "Preparing", "Out for Delivery", "Delivered"]
    current_status = order["status"]
    status_index = statuses.index(current_status) if current_status in statuses else 0

    return render_template(
        "order_details.html",
        order=order,
        items=items,
        statuses=statuses,
        status_index=status_index
    )


# -------------------------------------------------------------------
# MAIN RUNNER
# -------------------------------------------------------------------

if __name__ == "__main__":
    # Runs on standard port 5000 or specified PORT
    port = int(os.environ.get("PORT", 5000))
    print(f"Starting FarmToHome Web Application on http://127.0.0.1:{port}")
    app.run(host="0.0.0.0", port=port, debug=True)
