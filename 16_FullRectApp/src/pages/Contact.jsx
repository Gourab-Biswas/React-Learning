import React from 'react'

const Contact = () => {
  return (
    <div className="contact">
      <div className="container">
        <h1 className='hi'>Contact Us</h1>
        <form action="">
          <input type="text" autoComplete='off' name='username' placeholder='Enter Your Name' />
          <input type="text" autoComplete='disable' name='email' placeholder='Enter Your Email' />
          <textarea name="message" id="" cols="30" rows="7" placeholder='Enter Your Message'></textarea>
          <button type="submit" className='btn'>SEND</button>
        </form>
      </div>
    </div>
  )
}

export default Contact