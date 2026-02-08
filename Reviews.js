import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ name: '', rating: 5, comment: '', date: '' });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:5000/api/reviews').then(res => setReviews(res.data));
  }, []);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const review = { ...form, date: new Date().toISOString() };
    axios.post('http://localhost:5000/api/reviews', review).then(() => {
      setSuccess(true);
      setReviews([...reviews, review]);
    });
  };

  return (
    <div className="reviews">
      <h2>Reviews</h2>
      <div className="reviews-list">
        {reviews.map((r, i) => (
          <div key={i} className="review-item">
            <strong>{r.name}</strong> <span>({r.rating}/5)</span>
            <p>{r.comment}</p>
            <small>{r.date}</small>
          </div>
        ))}
      </div>
      <h3>Leave a Review</h3>
      {success ? <p>Thank you for your review!</p> : (
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <input name="rating" type="number" min="1" max="5" value={form.rating} onChange={handleChange} required />
          <textarea name="comment" placeholder="Comment" value={form.comment} onChange={handleChange} required />
          <button type="submit">Submit</button>
        </form>
      )}
    </div>
  );
};

export default Reviews;
