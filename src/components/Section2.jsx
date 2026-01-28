import React from 'react'
import big from "./photo/biggirl.png"
import smll from "./photo/smollgirl.png"

const Section2 = () => {
  return (
    <div className='section_two container'>
      <div className='bigimg'><img src={big} alt="" />
      <div className='simg'>
        <p>Customized For</p>
        <img src={smll} alt="" />
        <p>Mikayla</p>
        <p>Your custom contents</p>
        <p>• Understand Your Stress</p>
        <p>• Anger Management</p>
        </div>
        </div>
        <div className='sec_two_in'>
          <p className='sec_two_p'>Our product</p>
          <h3 className='sec_two_h3'>You tell us your stress,
                  We make your diary</h3>
          <p className='sec_two_pp'>Everyone experiences it, and in different ways.
            Let Alivio guide you, in a personalized journal experience, to overcome your stress.</p>
            <button className='sec_two_btn'>Find Your Way</button>
        </div>
    </div>
  )
}

export default Section2