import React from 'react';
import data from '../restApi.json';

const Qualities = () => {
  const { ourQualities } = data.data[0]; // ✅ fixed access

  return (
    <section className='qualities' id='qualities'>
      <div className="container">
        {ourQualities?.length > 0 ? (
          ourQualities.map(element => (
            <div className="card" key={element.id}>
              <img src={element.image} alt={element.title} />
              <p className="title">{element.title}</p>
              <p className="description">{element.description}</p>
            </div>
          ))
        ) : (
          <p>No qualities found.</p>
        )}
      </div>
    </section>
  );
};

export default Qualities;
