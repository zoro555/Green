import React from 'react'
import img1 from "./photo/01.png"
import img2 from "./photo/02.png"
import img3 from "./photo/03.png"
import notecup from "./photo/notecup.png"
import book from "./photo/book.png"
import girl from "./photo/girl.png"

const Section = () => {
  return (
    <div className='section container'>
        <div className='section_insec'>
          <div className='section_insec_in'>
          <div>
            <p className='in_p'>How it works</p>
            <h3>Understand & Release the stress in 3 steps</h3>
        </div>
        <div className='section_insect_in1'>
          <p className='in1_p'>
            Alivio offers as many journals it takes, tackling different areas such as anxiety, overwhelmedness, sadness, or anger, and a variety of personal causes, to help you become aware of your emotions, and guide you in how to manage stress.
          </p>
        </div>
        </div>
        <div className='img_sec'>
          <div className='img_sec01'>
          <img  src={img1} alt="01" /> 
          <p>
            Answer a quick survey about how you express yourself, what causes you stress, and what area would you like to work on. This way, we can fully personalize your journal!
          </p>
          <img src={notecup} alt="#" />
          </div>
          <div className='img_sec02'>
          <img src={img2} alt="" />
          <p>
            Write, draw, reflect, understand. Alivio will guide you through the prompts and will help you manage your stress!
          </p>
          <img src={book} alt="02" />
          </div>
          <div className='img_sec03'>
          <img src={img3} alt="#" />
          <p>
            Now you are aware, and have a way to manage and overcome your own stress.
            What are you waiting for? Alivio today!
          </p>
          <img src={girl} alt="" />
        </div>
        </div>
        </div>
    </div>
  )
}

export default Section