const mysql = require('mysql2');
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234'
});

connection.connect(function(err) {
    if (err) {
        console.error("Connection Error:", err);
        return;
    }

    console.log("Connected!");

    connection.query(
        "CREATE DATABASE IF NOT EXISTS shopping2",
        function(err, result) {
            if (err) {
                console.error(err);
                return;
            }

            console.log("Database created");
            console.log(result);

            connection.end();
        }
    );
});