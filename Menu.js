import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Menu = () => {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/menu').then(res => setMenu(res.data));
  }, []);

  return (
    <div className="menu">
      <h2>Menu</h2>
      <div className="menu-list">
        {menu.map(item => (
          <div key={item._id} className="menu-item">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <span>${item.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
