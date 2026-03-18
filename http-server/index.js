const express = require('express');
const app = express();
const PORT = 5000;
const path = require('path');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'about.html'));
});

app.get('/form', (req, res) => {
    res.sendFile(path.join(__dirname, 'form.html'));
});

// ✅ Fixed: Added POST /form handler
app.post('/form', (req, res) => {
    const { name, email, password } = req.body;
    console.log('Form submitted:', { name, email, password });
    res.send(`Thanks for registering, ${name}!`);
});

app.put('/updated', (req, res) => {
    res.send('Data updated successfully');
});

app.delete('/deleted', (req, res) => {
    res.send('Data deleted successfully');
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});