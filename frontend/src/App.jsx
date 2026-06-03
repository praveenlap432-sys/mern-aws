import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

const App = () => {
  const [productsKids, setProductsKids] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3400/allproductk`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProductsKids(data);
        }
      });
  }, []);
  return (
    <div>
      <section>
        {productsKids.map((product) => (
          <div key={product._id}>
            <h2>{product.title}</h2>
            <p>{product.des}</p>
            <p>Price: {product.price}</p>
          </div>
        ))}
      </section>
    </div>
  )
}

export default App