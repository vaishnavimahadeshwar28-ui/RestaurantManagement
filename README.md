🍽️ Restaurant Management System

A full-stack Restaurant Management System developed to manage restaurant operations such as food/menu management, cooking/availability status, customer information, billing, payments, and transactions.

The system provides a user-friendly frontend, a Node.js backend, REST APIs, and MongoDB for storing and managing application data.

📌 Project Overview

The Restaurant Management System is a web-based application designed to simplify and organize common restaurant operations.

The application allows restaurant staff to:

Manage food and menu items
Add, edit, and delete food items
Manage food availability
View available menu items
Add food items to a shopping cart
Manage cart quantities
Calculate subtotal, tax, discount, and final bill
Manage customer information
Record transactions
Manage payment and order status
View previous transactions
Store restaurant data securely in MongoDB

The project follows a frontend–backend–database architecture, where the frontend communicates with the Node.js backend through REST APIs, and the backend communicates with MongoDB using Mongoose.

🛠️ Technologies Used
Frontend
HTML5 – Website structure
CSS3 – Styling, layout, responsiveness, and UI design
JavaScript – Dynamic functionality and API communication
Fetch API – Communication between frontend and backend
LocalStorage – Temporary storage of shopping cart information
Backend
Node.js – JavaScript runtime environment
Express.js – Backend framework and REST API development
Mongoose – MongoDB object modeling and database interaction
Database
MongoDB – NoSQL database
MongoDB Compass – Database management and visualization
Development Tools
Visual Studio Code
Node.js / npm
Postman – API testing
MongoDB Compass
Git / GitHub
🏗️ System Architecture

The project follows a three-layer architecture:

                  RESTAURANT MANAGEMENT SYSTEM

                         ┌──────────────┐
                         │    USER      │
                         └──────┬───────┘
                                │
                                ▼
                    ┌────────────────────┐
                    │     FRONTEND       │
                    │ HTML + CSS + JS    │
                    └─────────┬──────────┘
                              │
                         Fetch API
                              │
                              ▼
                    ┌────────────────────┐
                    │      BACKEND       │
                    │ Node.js + Express  │
                    └─────────┬──────────┘
                              │
                           Mongoose
                              │
                              ▼
                    ┌────────────────────┐
                    │      DATABASE      │
                    │      MongoDB       │
                    └────────────────────┘
Data Flow
Frontend
   ↓
JavaScript Fetch API
   ↓
REST API
   ↓
Express.js
   ↓
Mongoose
   ↓
MongoDB
   ↑
Response in JSON format
   ↑
Express.js
   ↑
Frontend JavaScript
📂 Project Structure
RestaurantManagement/
│
├── frontend/
│   ├── css/
│   │   ├── style.css
│   │   ├── menu.css
│   │   └── billing.css
│   │
│   ├── js/
│   │   ├── main.js
│   │   ├── menu.js
│   │   ├── cart.js
│   │   ├── billing.js
│   │   ├── customers.js
│   │   └── transactions.js
│   │
│   ├── images/
│   │
│   ├── index.html
│   ├── menu.html
│   ├── cart.html
│   ├── billing.html
│   ├── customers.html
│   └── transactions.html
│
├── backend/
│   ├── models/
│   │   ├── Menu.js
│   │   ├── Customer.js
│   │   └── Transaction.js
│   │
│   ├── routes/
│   │   ├── menuRoutes.js
│   │   ├── customerRoutes.js
│   │   └── transactionRoutes.js
│   │
│   └── server.js
│
├── .env
├── package.json
├── package-lock.json
└── README.md

The exact file/folder names may vary depending on the final project structure.

🍔 Main Modules
1. Dashboard / Home

The dashboard provides an overview of the restaurant system and navigation to different sections.

It acts as the main entry point for the application.

2. Menu Management

The Menu module manages all restaurant food items.

Main functionalities
Display food items
Add new food
Edit existing food
Delete food
Set food availability
Display food categories
Display food prices and descriptions
Example menu information
Food Name
Category
Price
Description
Image
Availability
Menu API
GET     /api/menu
POST    /api/menu
PUT     /api/menu/:id
DELETE  /api/menu/:id
👨‍🍳 3. Cooking / Food Availability

The cooking/food management functionality allows restaurant staff to control whether a food item is currently available.

For example:

Pizza        → Available
Burger       → Available
Pasta        → Unavailable

When an item is unavailable, customers should not be able to add it to their cart.

This helps maintain accurate menu information.

🛒 4. Shopping Cart

The Cart module allows users to select food items before placing an order.

Cart functionalities
Add food to cart
Increase quantity
Decrease quantity
Remove food
Clear cart
Calculate subtotal
Calculate total quantity

The cart uses browser LocalStorage so that cart information can remain available after refreshing the page.

Cart flow
Menu
  ↓
Add to Cart
  ↓
LocalStorage
  ↓
Cart
  ↓
Billing
💰 5. Billing

The Billing module calculates the final amount of an order.

The bill can contain:

Subtotal
Tax
Discount
Final Total

Example:

Item Total      ₹500
Tax              ₹25
Discount         ₹10
--------------------
Final Total     ₹515

The billing module takes the selected items from the cart and calculates the amount payable by the customer.

👥 6. Customer Management

The Customer module stores and manages customer information.

Customer information can include
Customer name
Phone number
Email
Address
Other required customer details
Customer APIs
GET     /api/customers
POST    /api/customers

Customer information is stored permanently in MongoDB.

💳 7. Transactions & Payments

The Transaction module records completed orders and their payment information.

A transaction can contain:

Transaction ID
Order ID
Customer Details
Ordered Items
Subtotal
Tax
Discount
Total Amount
Payment Method
Payment Status
Order Status
Date / Time
Transaction APIs
GET     /api/transactions
POST    /api/transactions

Transactions are stored in MongoDB so that previous orders can be viewed later.

🗄️ Database

The application uses MongoDB as its database.

MongoDB stores information as documents instead of traditional relational tables.

Main collections can include:

menus
customers
transactions
Menu Document
{
  "name": "Margherita Pizza",
  "category": "Pizza",
  "price": 299,
  "description": "Classic cheese pizza",
  "isAvailable": true
}
Customer Document
{
  "name": "Customer Name",
  "phone": "XXXXXXXXXX",
  "email": "customer@example.com"
}
Transaction Document
{
  "orderId": "ORD1001",
  "totalAmount": 599,
  "paymentMethod": "UPI",
  "paymentStatus": "Paid"
}
🔗 Backend API

The backend provides REST APIs that allow the frontend to communicate with the database.

Base URL
http://localhost:5000
Menu APIs
Method	Endpoint	Purpose
GET	/api/menu	Get all menu items
POST	/api/menu	Add a menu item
PUT	/api/menu/:id	Update a menu item
DELETE	/api/menu/:id	Delete a menu item
Customer APIs
Method	Endpoint	Purpose
GET	/api/customers	Get customers
POST	/api/customers	Add a customer
Transaction APIs
Method	Endpoint	Purpose
GET	/api/transactions	Get transactions
POST	/api/transactions	Create a transaction
🧪 API Testing

The APIs can be tested using Postman.

Example:

GET http://localhost:5000/api/menu

Postman can be used to test:

GET
POST
PUT
DELETE

requests.

Example API flow:

Postman
   ↓
Express API
   ↓
Mongoose
   ↓
MongoDB
   ↓
JSON Response
🔐 Environment Variables

Sensitive database information should be stored in a .env file rather than directly inside the source code.

Example:

PORT=5000
MONGO_URI=your_mongodb_connection_string

The .env file should not be uploaded to GitHub.

Add it to .gitignore:

.env
node_modules/
⚙️ Installation & Setup
Step 1 — Clone the project
git clone <your-github-repository-url>
Step 2 — Open the project
cd RestaurantManagement
Step 3 — Install dependencies
npm install
Step 4 — Configure MongoDB

Make sure MongoDB is installed and running on your system.

MongoDB Compass can be used to view and manage the database.

Configure the MongoDB connection in .env.

Example:

MONGO_URI=mongodb://127.0.0.1:27017/RestaurantManagement
Step 5 — Start the server
node server.js

The application should run at:

http://localhost:5000
▶️ Running the Project

After starting the backend:

node server.js

Open the following URL in your browser:

http://localhost:5000

The frontend communicates with the backend through the REST APIs.

🔄 Complete Order Flow

The complete order process works as follows:

Customer
   ↓
View Menu
   ↓
Select Food
   ↓
Add to Cart
   ↓
Cart stored in LocalStorage
   ↓
Billing
   ↓
Customer Details
   ↓
Payment Details
   ↓
Create Transaction
   ↓
POST /api/transactions
   ↓
Express.js
   ↓
Mongoose
   ↓
MongoDB
   ↓
Transaction Stored
📊 Important Features
✅ Menu
View menu
Add food
Edit food
Delete food
Food availability
Categories
Prices
✅ Cart
Add items
Remove items
Update quantity
Clear cart
Automatic calculations
LocalStorage persistence
✅ Billing
Subtotal calculation
Tax calculation
Discount calculation
Final amount
✅ Customers
Add customer
View customer information
Store customer information in MongoDB
✅ Transactions
Create transactions
View transactions
Store payment information
Track order/payment status
✅ Backend
REST APIs
CRUD operations
MongoDB connectivity
JSON responses
🔧 CRUD Operations

CRUD stands for:

C → Create
R → Read
U → Update
D → Delete

The project uses CRUD operations mainly for managing restaurant data.

Create

Add a new menu item or customer.

POST
Read

Retrieve menu, customers, or transactions.

GET
Update

Modify an existing menu item.

PUT
Delete

Remove a menu item.

DELETE
👩‍💻 Team Responsibilities
Aanchal

Responsible for:

Menu module
Food management
Cooking / food availability functionality
Menu frontend
Related API integration
Vaishnavi

Responsible for:

Transaction module
Bills / Billing
Payments
Transaction frontend
Related API integration

Both modules are integrated into the same Restaurant Management System.

🎯 Project Objectives

The main objectives of the project are:

To develop a centralized restaurant management system.
To simplify food and menu management.
To provide an organized shopping cart and billing process.
To maintain customer information digitally.
To record restaurant transactions.
To provide REST APIs for communication between frontend and backend.
To store restaurant information using MongoDB.
To reduce manual work and improve data management.
To provide a simple and user-friendly interface.
To demonstrate the practical implementation of full-stack web development.
⭐ Advantages
Easy to use
Centralized data management
Reduces manual work
Faster billing
Easy menu management
Organized transaction records
Persistent database storage
REST API based architecture
User-friendly interface
Can be expanded with additional restaurant features
🚀 Future Scope

The system can be further improved by adding:

User authentication and login
Admin and staff roles
Online food ordering
Real payment gateway integration
Order tracking
Kitchen order management
Inventory management
Table reservation
Sales reports
Revenue analytics
PDF invoice generation
Email/SMS notifications
Customer reviews and ratings
Responsive mobile application
Cloud deployment
🔒 Security Considerations

For a production version, the following security features should be implemented:

Password hashing
Authentication
Authorization
Input validation
API security
Environment variables for credentials
Secure database access
HTTPS
Protection against unauthorized requests
🧰 Development Tools
Tool	Purpose
Visual Studio Code	Code development
Node.js	Backend runtime
Express.js	REST API
MongoDB	Database
MongoDB Compass	Database management
Postman	API testing
Git	Version control
GitHub	Project repository
📌 Project Summary

The Restaurant Management System is a full-stack web application that combines a simple HTML/CSS/JavaScript frontend with a Node.js and Express.js backend and MongoDB database.

The application provides modules for menu management, cooking/food availability, cart management, billing, customer management, transactions, and payments.

The frontend communicates with the backend through REST APIs, while Mongoose is used to interact with MongoDB. LocalStorage is used for temporary cart management, while important restaurant information such as menu items, customers, and transactions is stored in MongoDB.

The project demonstrates the practical implementation of frontend development, backend development, REST APIs, database management, CRUD operations, API testing, and full-stack web application architecture.

👩‍💻 Project Team

Restaurant Management System

Aanchal Gurjar — Menu & Cooking/Food Management
Vaishnavi Mahadeshwar — Transactions, Bills & Payments
📄 License

This project was developed for academic/educational purposes as part of a BSc IT project.

⭐ Conclusion

The Restaurant Management System provides a structured digital solution for managing important restaurant operations. By integrating a web-based frontend, Node.js backend, REST APIs, and MongoDB database, the system demonstrates how modern full-stack technologies can be used to build a practical restaurant management application.
