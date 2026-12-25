import React from 'react';
import './support.css';
function Hero() {
    return ( 
        <div className='support'>

        <div className='hero_support'>
            <h1>Support Portal</h1>
        <button>My Ticket</button>
        </div>




        <div className='d-flex align-items-center bg-white rounded-1 p-3 mx-5  '
  style={{ border: '1px solid #e0e0e0',boxShadow: '0 2px 4px rgba(0, 0, 0, 0.03)' }}
>
  <i className='fa-solid fa-magnifying-glass text-secondary me-3'></i>
  <input 
    type='text'
    className='form-control border-0 shadow-none p-0 fs-5 placeholder-muted' 
    placeholder='Eg: How do I open my account, How do i activate F&O...' 
    />
</div>
  </div>

     );
}

export default Hero;