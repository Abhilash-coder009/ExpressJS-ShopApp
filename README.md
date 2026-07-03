# Shopping App API

A simple REST API built with **Express.js** and **MySQL** to manage a shopping product catalog.

## 🚀 Features

- **Product Management**: Full CRUD operations for products.
  - List all products.
  - Retrieve a specific product by ID.
  - Add new products to the catalog.
  - Update product details (cost, quantity, etc.).
  - Rename products.
  - Remove products from the catalog.
- **MySQL Integration**: Persistent storage using a MySQL database.

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Development Tool**: Nodemon

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd Shopping_app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Database Setup**:
   - Ensure you have MySQL installed and running.
   - Update the database credentials in the connection files (`host`, `user`, `password`).
   - The project includes several helper scripts for database setup:
     - `dbshop.js`: Creates the `shopping2` database.
     - `dbtables.js`: Creates the necessary tables.
     - `dbconn.js`: Inserts initial sample data.
     - `dbupdates.js`: Performs various updates and queries.
   - Run them sequentially using `node <filename>.js` to set up your environment.

4. **Run the Application**:
   ```bash
   npm start
   # or
   nodemon index.js
   ```
   The server will run on `http://localhost:3001`.

## 📑 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Home route - checks if API is running |
| `GET` | `/products` | Get all products |
| `GET` | `/products/:id` | Get a product by its ID |
| `POST` | `/products` | Create a new product |
| `PUT` | `/products/:id` | Update a product's details |
| `PUT` | `/rename/:id` | Update only the name of a product |
| `DELETE` | `/products/:id` | Delete a product by ID |

## 👤 Author

**Abhilash**
