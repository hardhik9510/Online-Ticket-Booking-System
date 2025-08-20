const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/ticketBooking', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB:', err));

// Ticket Schema
const ticketSchema = new mongoose.Schema({
    movie: String,
    seats: [String],
    totalPrice: Number,
    date: { type: Date, default: Date.now }
});

const Ticket = mongoose.model('Ticket', ticketSchema);

// Routes
app.post('/api/tickets', async (req, res) => {
    try {
        const ticket = new Ticket(req.body);
        await ticket.save();
        res.status(201).send(ticket);
    } catch (err) {
        res.status(400).send(err);
    }
});

app.get('/api/tickets', async (req, res) => {
    try {
        const tickets = await Ticket.find().sort('-date');
        res.send(tickets);
    } catch (err) {
        res.status(500).send(err);
    }
});

// Start Server
const port = 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
