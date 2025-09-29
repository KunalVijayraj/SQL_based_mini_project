const { faker } = require('@faker-js/faker');
const mysql = require("mysql2");
const express = require("express");
const app = express();
const path = require("path");
const methodOverride = require("method-override");
const { v4: uuidv4 } = require('uuid');

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(express.static(path.join(__dirname, "/public")));

app.use(methodOverride("_method"));
app.use(express.urlencoded( { extended: true }));

// To connect Node with MySQL
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "delta_Course_app",
    password: "NCAtent#13"
});

let getRandomUser = () => {
    return [
      faker.string.uuid(),
      faker.internet.username(),
      faker.internet.email(),
      faker.internet.password(),
    ];
}

// Home Route
app.get("/", (req, res) => {
    let q = `SELECT count(*) FROM user;`;
    try {
    connection.query(q, (err, result) => {
        if(err) throw err;
        let count = result[0]["count(*)"];
        res.render("home.ejs", { count });
    });
    } catch(err) {
        console.log(err);
        res.send(`Some error in the DB`);
    }
});

// Show Route
app.get("/users", (req, res) => {
    let q = `SELECT * FROM user;`;
    try {
        connection.query(q, (err, users) => {
            if(err) throw err;
            res.render("showusers.ejs", { users });
        });
    } catch (err) {
        console.log(err);
        res.send("some error in DB");
    }
});
// Add User Route
app.get("/users/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/users", (req, res) => {
    let id = uuidv4();
    let { username, email, password } = req.body;

    let q = "INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?);";
    try {
        connection.query(q, [id, username, email, password], (err, result) => {
            if(err) throw err;
            console.log("Row inserted");
            res.redirect("/");
        });
    } catch (err) {
        console.log(err);
        res.send("some error in DB");
    }
});

// Edit Route
app.get("/users/:id/edit", (req, res) => {
    let { id } = req.params;
    let q = `SELECT * FROM user WHERE id = "${id}"`;
    try {
        connection.query(q, (err, result) => {
            if(err) throw err;
            let user = result[0];
            res.render("edit.ejs", { user });
        });
    } catch (err) {
        console.log(err);
        res.send("some error in DB");
    }
});
// Update Route
app.patch("/users/:id", (req, res) => {
  let { id } = req.params;
  let { username: formUsername, password: formPass } = req.body;

  let q = `SELECT * FROM user WHERE id = "${id}"`;
  try {
      connection.query(q, (err, result) => {
        if(err) throw err;
        let user = result[0];
        if (formPass != user.password) {
            res.send("Wrong password");
        } else {
          let q2 = `UPDATE user SET username = "${formUsername}" WHERE id = "${id}"`;
          connection.query(q2, (err, result) => {
            if(err) throw err;
            res.redirect("/users");
          });
        }
      });
  } catch (err) {
      console.log(err);
      res.send("some error in DB");
  }
});

// Delete Route
app.get("/users/:id/delete", (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM user WHERE id = "${id}"`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      res.render("delete.ejs", { user });
    });
  } catch (err) {
    console.log(err);
    res.send("some error in DB");
  }
});
app.delete("/users/:id", (req, res) => {
  let { id } = req.params;
  let { password: formPass} = req.body;
  
  let q = `SELECT * FROM user WHERE id = "${id}"`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      if (formPass != user.password) {
        res.send("Wrong Password");
      } else {
        let q2 = `DELETE FROM user WHERE id = "${id}"`;
        connection.query(q2, (err, result) => {
          if(err) throw err;
          res.redirect("/");
        });
      }
    });
  } catch (err) {
    console.log(err);
    res.send("some error in DB");
  }
});





app.listen("8080", () => {
    console.log("server is listening to port 8080");
});

// <---------------->

// const { faker } = require('@faker-js/faker');
// const mysql = require("mysql2");

// let getRandomUser = () => {
//   return [
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// }

// // Inserting New Data
// let q = "INSERT INTO user (id, username, email, password) VALUES ?";

// let data = [];
// for (let i = 0; i < 100; i++) {
// data.push(getRandomUser());  // Fake Users

// }

// const connection = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   database: 'delta_Course_app',
//   password: 'NCAtent#13'

// });

// try {
//   connection.query(q, [data], (err, result) => {
//     if(err) throw err;
//     console.log(result);
//   });
// } catch (err) {
//   console.log(err);
// }

// connection.end();


