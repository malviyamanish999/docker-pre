const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

// Render form
app.get('/', (req, res) => {
    res.render('index');
});

// Handle form submission
app.post('/submit', async (req, res) => {
    try {
        const response = await axios.post('http://backend:5000/api/data', req.body);
        res.send(response.data);
    } catch (err) {
        res.send('Error connecting to backend');
    }
});

app.listen(3000, () => console.log('Frontend running on port 3000'));