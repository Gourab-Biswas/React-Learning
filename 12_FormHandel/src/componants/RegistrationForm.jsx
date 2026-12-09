import React, { useState } from "react";

const RegistrationForm = () => {

    const [user, setUser] = useState({
        firstname:"",
        lastname:"",
        email:"",
        phoneNumber:""
    })
    const handleInputChange = (e)=>{
        const {name,value} = e.target
        setUser((prev)=>({...prev,[name]:value}))
    }

    const handleSubmit =(e)=>{
        e.preventDefault()
        console.log(user);
        
    }
  return (
    <div>
      <h1>RegistrationForm</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="first">First Name:</label>
          <input type="text" id="first" name="firstname" value={user.firstname} onChange={handleInputChange}/>
        </div>
        <div>
          <label htmlFor="last">Last Name:</label>
          <input type="text" id="last" name="lastname" value={user.lastname} onChange={handleInputChange}/>
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" value={user.email} onChange={handleInputChange}/>
        </div>
        <div>
          <label htmlFor="number">Number:</label>
          <input type="number" id="number" name="phoneNumber" min={0} value={user.phoneNumber} onChange={handleInputChange}/>
        </div>
        <div>
            <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;
