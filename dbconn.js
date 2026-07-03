const mysql = require("mysql2");
var connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'shopping2'
});
connection.connect(function (err) {
    if (err) throw err;

    connection.query(
        "insert into Product values ('Burger','food',100),('Momo','food',150),('Maggie','food',200)",
        function (err, result, fields) {
            if (err) throw err;
            console.log(result);
        }
    );
});
connection.connect(function (err) {
    if (err) throw err;

    connection.query(
        "insert into Customer values ('ashwini','bangalore'),('inchara','delhi'),('neha','chennai')",
        function (err, result, fields) {
            if (err) throw err;
            console.log(result);
        }
    );
});