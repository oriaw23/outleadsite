const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// מאפשר גישה לנתיב public
app.use(express.static('public'));

// ניהול POST (טפסים)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// דף הבית
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '/public/index.html'));
});

// דף הרשמה
app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, '/public/register.html'));
});

// נקודת קצה לטפסי הרשמה (דוגמא)
app.post('/signup', (req, res) => {
    console.log('טופס נשלח:', req.body);
    res.send('נרשמת בהצלחה!');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
