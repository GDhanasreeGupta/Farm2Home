# 🌾 FarmToHome - Direct Farmer-to-Customer Marketplace

> **Smart India Hackathon (SIH) & College Prototype Project**  
> A transparent, direct agricultural supply chain web platform connecting regional farmers directly with retail consumers, eliminating middlemen markups, securing fair farmer livelihoods, and delivering uncompromised farm freshness to households.

---

## 📌 Problem Statement
In traditional agricultural distribution chains, **4 to 6 layers of intermediaries** (village brokers, commission agents, wholesalers, cold-storage hoarders, sub-dealers, and retail vendors) inflate consumer prices by up to **200% to 300%**, while farmers often receive barely **20% to 30%** of the end consumer value. Intermediaries also delay transport, leading to produce deterioration and food wastage.

## 💡 The FarmToHome Solution
**FarmToHome** creates a direct digital highway connecting farmers with nearby consumers:
- **Fair Price Realization:** Farmers determine their own selling prices and retain 100% of the produce value.
- **Consumer Savings:** Households get freshly harvested produce at prices 20–30% lower than traditional supermarkets.
- **Same-Day Freshness:** Harvest happens *after* orders are confirmed—zero artificial ripening or cold-storage degradation.
- **End-to-End Transparency:** Customers know the exact farmer, farm location, and harvest quality grade behind each vegetable.

---

## ✨ Key Features

1. **Modern Responsive Landing Page:**
   - Hero banner with mission statement and direct action triggers.
   - Value propositions: Direct Farmer Connection, Fair & Transparent Pricing, Peak Farm Freshness, Easy Delivery.
   - Interactive 5-step *"How It Works"* pipeline.
   - Regional growers and verified farmer spotlights.

2. **User Registration & Roles:**
   - Dual-role onboarding: **Farmer** and **Customer**.
   - Input fields: Full Name, Email, Password (securely hashed), Phone, Farm/Delivery Location, and Role.
   - Secure SQLite persistence.

3. **Secure Authentication & Session Management:**
   - Role-based session access.
   - Automated routing: Farmers are directed to **Farmer Dashboard**; Customers to **Customer Dashboard**.
   - One-click instant demo credentials for hackathon evaluation.

4. **Farmer Dashboard & Harvest Management:**
   - Live KPI metrics: Total Listed Produce, In-Stock Batches, Orders Received, Total Direct Earnings (₹).
   - Instant listing of new crops: Name, Category, Description, Quantity (kg), Price/kg, Quality Grade, Farm Location, Photo URL.
   - Real-time stock status monitoring.

5. **Customer Order Fulfillment & Live Status Updates:**
   - Farmers view incoming orders specific to their harvest.
   - 4-stage fulfillment controls: `Confirmed` &rarr; `Preparing` &rarr; `Out for Delivery` &rarr; `Delivered`.

6. **Product Marketplace:**
   - Live product cards with image, farmer name, farm location, quality badge, available stock, and price per kg.
   - Real-time keyword search across vegetables, crops, and descriptions.
   - Multi-category filter (Vegetables, Leafy Greens, Fruits, Spices, Grains).
   - Region / farm location filter.
   - Price sorting: *Low to High*, *High to Low*, and *Newest Harvests*.

7. **Product Details Page:**
   - High-resolution produce visuals and quality inspection badges.
   - Detailed farm notes, grower phone contact, and farm location.
   - Dynamic quantity selector (in kg) with stock limitation checks.

8. **Shopping Basket & Seamless Checkout:**
   - Real-time quantity adjustment (`+` / `-` / `Remove`).
   - Automated item subtotal, delivery fee calculation (Free delivery above ₹150), and grand total.
   - Direct address confirmation with instant order placement.

9. **Visual Order Tracking Timeline:**
   - Attractive progressive milestone tracker:
     - `✓ Order Placed`
     - `✓ Confirmed`
     - `● Preparing` (Active status indicator)
     - `○ Out for Delivery`
     - `○ Delivered`
   - Complete itemized invoice breakdown with direct farmer details.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | HTML5, CSS3 (Modern Agricultural Theme), JavaScript (ES6+), Jinja2 Templating |
| **Backend** | Python 3, Flask 3.0, Werkzeug (Secure Password Hashing & Sessions) |
| **Database** | SQLite3 (Auto-seeded with sample farmers, customers, and standard crop prices) |
| **Architecture** | MVC / Modular database helper ready for MySQL drop-in replacement |

---

## 📁 Project Structure

```
FarmToHome/
│
├── app.py                  # Core Flask server, routing, authentication, order lifecycle
├── database.py             # SQLite schema, tables (users, products, orders, order_items), demo data
├── requirements.txt        # Python package dependencies
├── README.md               # Comprehensive documentation and hackathon presentation guide
├── .gitignore              # Ignored files (venv, *.db, pycache)
│
├── static/
│   ├── style.css           # Modern agricultural CSS, responsive grids, timeline, UI widgets
│   └── script.js           # Client-side validation, demo autofills, role card interactions
│
└── templates/
    ├── base.html           # Base layout, navbar with cart badge, flash messages, footer
    ├── index.html          # Landing page with hero, How It Works, featured harvests
    ├── login.html          # Login page with 1-click hackathon demo credentials
    ├── register.html       # Dual-role registration (Farmer / Customer)
    ├── farmer.html         # Farmer dashboard, KPI metrics, order status manager
    ├── add_product.html    # Harvest listing form with preset crop helpers
    ├── customer.html       # Customer dashboard, recent orders, recommended harvests
    ├── products.html       # Marketplace catalog, search, category/location filters, sorting
    ├── product_details.html# In-depth product view, farmer contact, quantity selector
    ├── cart.html           # Shopping cart and streamlined address checkout
    ├── orders.html         # Customer order history table
    └── order_details.html  # Live visual order tracking timeline and invoice
```

---

## 🚀 How to Run Locally in VS Code

### Prerequisites
- Python 3.8+ installed on your computer.

### Step-by-Step Installation:

1. **Clone or Open the Project Folder:**
   ```bash
   cd FarmToHome
   ```

2. **Create a Virtual Environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate the Virtual Environment:**
   - **Windows (PowerShell):**
     ```powershell
     venv\Scripts\activate
     ```
   - **Windows (Command Prompt):**
     ```cmd
     venv\Scripts\activate.bat
     ```
   - **macOS / Linux:**
     ```bash
     source venv/bin/activate
     ```

4. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the Application:**
   ```bash
   python app.py
   ```

6. **Open in Your Browser:**
   Visit: `http://127.0.0.1:5000`

> 💡 *Note: The SQLite database (`farmtohome.db`) and all seed demo accounts and products are created automatically on the first startup!*

---

## 🧑‍🌾 Pre-Loaded Demo Accounts

For hackathon presentation and quick testing, the following accounts are pre-configured:

| Role | Email | Password | Details |
|---|---|---|---|
| **Farmer** | `ramesh@farmer.com` | `password123` | Ramesh Kumar, Nashik (Tomatoes, Onions, Cauliflower) |
| **Farmer** | `sunita@farmer.com` | `password123` | Sunita Devi, Kolar (Potatoes, Carrots, Green Chillies) |
| **Farmer** | `rajesh@farmer.com` | `password123` | Rajesh Patil, Pune (Brinjals, Fresh Spinach) |
| **Customer** | `customer@demo.com` | `password123` | Ananya Sharma, Bengaluru (Has active sample order) |

---

## 🎯 Complete Hackathon Demo Flow

1. **Open Landing Page (`/`):**
   - Show the hero banner, direct farmer value proposition, and the 5-step *How It Works* pipeline.
2. **Farmer Login (`/login`):**
   - Click the *"Farmer Demo (Ramesh)"* instant login button.
   - Review the **Farmer Dashboard** with real-time earnings (₹), product inventory, and incoming customer orders.
3. **List Produce (`/farmer/add-product`):**
   - Use the 1-click crop preset (e.g. *Carrot* or *Brinjal*) or fill custom harvest details.
   - Submit and see it immediately listed in the marketplace.
4. **Customer Login (`/login`):**
   - Sign in as *Customer (Ananya)*.
5. **Marketplace Discovery (`/products`):**
   - Search for "Tomato" or filter by *Category: Vegetables* or sort by *Price: Low to High*.
6. **Product Details & Basket (`/product/1` &rarr; `/cart`):**
   - View quality grade, farmer phone, adjust quantity to 3 kg, and click *Add to Shopping Basket*.
7. **Instant Checkout (`/checkout`):**
   - Verify items, delivery address, and click **Place Order Now**.
8. **Live Order Tracking (`/order/<id>`):**
   - View the visual progress tracker: `Order Placed` &rarr; `Confirmed` &rarr; `Preparing` &rarr; `Out for Delivery` &rarr; `Delivered`.
9. **Fulfillment Update:**
   - Log back into the Farmer Dashboard, switch the order to `Out for Delivery` or `Delivered`, and watch the customer timeline update!

---

## 🔮 Future Enhancements
- **Multi-lingual Support:** Regional languages (Hindi, Marathi, Kannada, Telugu, Tamil) for non-English literate rural farmers.
- **IoT & Cold-Chain Tracking:** Temperature and humidity telemetry for sensitive greens during transit.
- **Direct UPI / Escrow Integration:** Automated payment release upon customer QR-code delivery verification.
- **MySQL / PostgreSQL Migration:** Simply swap the connection string in `database.py` for cloud-hosted relational databases.
