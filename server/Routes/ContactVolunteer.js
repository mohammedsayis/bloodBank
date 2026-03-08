const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");


router.post("/contact", async(req, res) => {
     const  {message , volunteer}  = req.body;
    const email = volunteer.email;
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "mohammedsayis@gmail.com",
                pass: "ukds qhus kfgp glux", // Gmail App Password
            },
        })
        const mailOptions = {
            from: email,
            to: email,
            text: message,
        };

      await transporter.sendMail(mailOptions);

        res.status(200).json({ message: "Email sent successfully..." })
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to send email " })

    }
})

module.exports = router;