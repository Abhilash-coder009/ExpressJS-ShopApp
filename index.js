const express = require("express");
const connection = require("./dbshop");

const app = express();
const PORT = 3001;

app.use(express.json());

// Connect to MySQL
connection.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
        return;
    }
    console.log("Database Connected Successfully");
});

// Home Route
app.get("/", (req, res) => {
    res.send("Shopping API Running...");
});


// ==========================
// Display All Products
// ==========================

app.get("/products", (req, res) => {

    const sql = "SELECT * FROM product";

    connection.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send(err);
        }

        res.json(result);

    });

});


// ==========================
// Display Product by ID
// ==========================

app.get("/products/:id", (req, res) => {

    const sql = "SELECT * FROM product WHERE product_id=?";

    connection.query(sql, [req.params.id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send(err);
        }

        if (result.length == 0) {
            return res.send("Product Not Found");
        }

        res.json(result[0]);

    });

});


// ==========================
// Insert Product
// ==========================

app.post("/products", (req, res) => {

    console.log(req.body);

    const product_id = req.body.product_id;
    const product_name = req.body.product_name;
    const product_cost = req.body.product_cost;
    const product_quantity = req.body.product_quantity;

    const sql = "INSERT INTO product(product_id,product_name,product_cost,product_quantity) VALUES(?,?,?,?)";

    connection.query(
        sql,
        [
            product_id,
            product_name,
            product_cost,
            product_quantity
        ],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).send(err);
            }

            res.send("Product Inserted Successfully");

        }
    );

});


// ==========================
// Update Product
// ==========================

app.put("/products/:id", (req, res) => {

    const sql =
        "UPDATE product SET product_name=?, product_cost=?, product_quantity=? WHERE product_id=?";

    connection.query(
        sql,
        [
            req.body.product_name,
            req.body.product_cost,
            req.body.product_quantity,
            req.params.id
        ],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).send(err);
            }

            if (result.affectedRows == 0) {
                return res.send("Product Not Found");
            }

            res.send("Product Updated Successfully");

        }
    );

});


// ==========================
// Rename Product
// ==========================

app.put("/rename/:id", (req, res) => {

    const sql =
        "UPDATE product SET product_name=? WHERE product_id=?";

    connection.query(
        sql,
        [
            req.body.product_name,
            req.params.id
        ],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).send(err);
            }

            if (result.affectedRows == 0) {
                return res.send("Product Not Found");
            }

            res.send("Product Name Updated Successfully");

        }
    );

});


// ==========================
// Delete Product
// ==========================

app.delete("/products/:id", (req, res) => {

    const sql = "DELETE FROM product WHERE product_id=?";

    connection.query(sql, [req.params.id], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send(err);
        }

        if (result.affectedRows == 0) {
            return res.send("Product Not Found");
        }

        res.send("Product Deleted Successfully");

    });

});


// ==========================
// Start Server
// ==========================

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});