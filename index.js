const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost:27017/restaurant', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const menuSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String
});
const Menu = mongoose.model('Menu', menuSchema);

const reservationSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  date: String,
  time: String,
  guests: Number
});
const Reservation = mongoose.model('Reservation', reservationSchema);

const reviewSchema = new mongoose.Schema({
  name: String,
  rating: Number,
  comment: String,
  date: String
});
const Review = mongoose.model('Review', reviewSchema);

app.get('/api/menu', async (req, res) => {
  const menu = await Menu.find();
  res.json(menu);
});

app.post('/api/reservation', async (req, res) => {
  const reservation = new Reservation(req.body);
  await reservation.save();
  res.json({ success: true });
});

app.get('/api/reviews', async (req, res) => {
  const reviews = await Review.find();
  res.json(reviews);
});

app.post('/api/reviews', async (req, res) => {
  const review = new Review(req.body);
  await review.save();
  res.json({ success: true });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
