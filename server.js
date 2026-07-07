const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Fake Database (Shuruat me testing ke liye)
let userAccount = {
    balance: 300, // User ko shuru me 300 rupees muft milenge testing ke liye
    username: "Player_1"
};

// 1. Route: Check balance and deduct entry fee
app.post('/api/start-game', (req, res) => {
    const entryFee = 100;
    
    if (userAccount.balance < entryFee) {
        return res.json({ success: false, message: "Insufficent Balance! Pehle wallet recharge karein." });
    }

    // Balance deduct karein
    userAccount.balance -= entryFee;
    res.json({ success: true, newBalance: userAccount.balance });
});

// 2. Route: Handle Game Over and rewards
app.post('/api/game-over', (req, res) => {
    const { score } = req.body;
    let message = "Game Over! Aap ka target poora nahi hua.";
    
    // Agar larka 2000 se zyada score banaye to usko Rs. 200 reward milega
    if (score >= 2000) {
        userAccount.balance += 200;
        message = "Mubarak ho! Aap ne 2,000 score cross kiya aur Rs. 200 jeet liye! 🎉";
    }

    res.json({ success: true, message: message, newBalance: userAccount.balance });
});

// 3. Route: EasyPaisa Manual Deposit Request
app.post('/api/deposit', (req, res) => {
    const { amount, trxId } = req.body;
    
    // Kyunki hum manual rakh rahe hain, admin (aap) direct balance approve kar dega
    userAccount.balance += parseInt(amount);
    
    res.json({ success: true, message: `Rs. ${amount} aapke wallet me add ho gaye hain! (TRX ID: ${trxId})`, newBalance: userAccount.balance });
});

// 4. Route: Get Current Balance
app.get('/api/get-balance', (req, res) => {
    res.json({ balance: userAccount.balance });
});

// Server running port
app.listen(3000, () => {
    console.log("🚀 Server running on: http://localhost:3000");
});
