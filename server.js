const express = require("express");
const app = express();
const bodyParser = require('body-parser');
const cors = require("cors");
const dotenv = require("dotenv").config();

const connectedDB = require("./config/db");

// Middleware FIRST
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use(express.json());

// Routes AFTER middleware
app.use("/books", require("./routes/books"));  // ✅ Fixed: app.use() not app.use =
app.use("/users", require("./routes/users"));  // ✅ Fixed: app.use() not app.use =

// Connect to database
connectedDB();

// Root route
app.get('/', (req, res) => {
  res.json({ message: "Bookstore API is running" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => { 
   console.log(`Server is running on port ${PORT}`);
});