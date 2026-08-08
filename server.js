const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

let otpStorage = {};

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
        user: 'muxeliongames@gmail.com',
        pass: 'zhux medj gjaf ppjm'
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 10000
});

app.post('/api/send-otp', (req, res) => {
    const { email } = req.body;
    const otpCode = Math.floor(1000 + Math.random() * 9000).toString();
    otpStorage[email] = otpCode;

    const mailOptions = {
        from: 'muxeliongames@gmail.com',
        to: email,
        subject: 'OTP Verification Code',
        text: 'Your OTP code is: ' + otpCode
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log('Error:', error.message);
            return res.status(500).json({ success: false, message: 'Email not sent' });
        }
        console.log('Email sent to:', email);
        res.json({ success: true, message: 'OTP sent successfully' });
    });
});

app.post('/api/reset-password', (req, res) => {
    const { email, otp, newPassword } = req.body;

    if (otpStorage[email] && otpStorage[email] === otp) {
        delete otpStorage[email];
        return res.json({ success: true, message: 'Password reset successfully' });
    } else {
        return res.status(400).json({ success: false, message: 'Invalid OTP code' });
    }
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
