import React from 'react'

const Footer = () => {
  return (
    <div className='footer container'>
      <div className='foot_in'>
          <div className='foot_in_one' style={{ color: 'white', fontSize: '30px',fontWeight: 'bold' }}><a href=''>Alivio</a></div>
        <ul>
          <li><a href="#">Why Alivio</a></li>
          <li><a href="#">Solutions</a></li>
          <li><a href="#">Community</a></li>
          <li><a href="#">Pricing</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Footer