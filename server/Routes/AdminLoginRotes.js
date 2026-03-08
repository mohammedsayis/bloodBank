
const express = require('express');
const jwt = require("jsonwebtoken");
const router = express.Router();


router.post("/admin", (req, res) => {
  const { username, password } = req.body;

  // Example fixed login
  if (username === "admin" && password === "1234") {
    const token = jwt.sign(
      { username },
      "secretkey",
      { expiresIn: "1m" }
    );

    return res.json({ token });
  }
  
  res.status(401).json({ message: "Invalid credentials" });
});




module.exports = router;