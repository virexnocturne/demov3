import React, { useState } from 'react';
import axios from 'axios';

const Reservation = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: 1 });
  const [success, setSuccess] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/reservation', form).then(() => setSuccess(true));
  };

  return (
    <div className="reservation">
      <h2>Make a Reservation</h2>
      {success ? <p>Reservation successful!</p> : (
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
          <input name="date" type="date" value={form.date} onChange={handleChange} required />
          <input name="time" type="time" value={form.time} onChange={handleChange} required />
          <input name="guests" type="number" min="1" value={form.guests} onChange={handleChange} required />
          <button type="submit">Reserve</button>
        </form>
      )}
    </div>
  );
};

export default Reservation;
