import React from 'react'
import imgh from "./photo/imgh.png"
const Section1 = () => {
  return (
    <div className='secone container'>
      <div className='secone_in'>
        <h3 className='h3'>Let's hear about Kayla's success story</h3>
        <p>See how well Alivio works in a real customer’s life. </p>
        <button className='sec_one_btn'>Let’s get started</button>
      </div>
      <video className='secone_video' controls>
         <source src="video.mp4" type="video/mp4">
         
         </source>
      </video>
    </div>
  )
}

export default Section1