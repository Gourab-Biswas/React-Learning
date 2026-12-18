import React from 'react'

const Contact = () => {

  const handleFormSubmit = (formData) =>{
      console.log(Object.fromEntries(formData.entries()));
  }

  return (
    <div className="contact">
      <div className="container">
        <h1 className='hi'>Contact Us</h1>
        <form action={handleFormSubmit}>
          <input required type="text" autoComplete='off' name='username' placeholder='Enter Your Name' />
          <input required type="text" autoComplete='disable' name='email' placeholder='Enter Your Email' />
          <textarea required name="message" id="" cols="30" rows="7" placeholder='Enter Your Message'></textarea>
          <button type="submit" className='btn'>SEND</button>
        </form>
      </div>
    </div>
  )
}

export default Contact