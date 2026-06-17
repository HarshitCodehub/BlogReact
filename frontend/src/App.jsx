import React from 'react'

const App = () => {
  return (
    <>
    <div>AI BLOGS</div>
    
    <ul>
      <li>What is AI?</li>
      <li>How AI works?</li>
      <li>Applications of AI</li>
      <li>Future of AI</li>
    </ul>
    
    <form onSubmit={(e) => {
      e.preventDefault();
      const name = e.target.name.value;
      const email = e.target.email.value;
      const message = e.target.message.value;
      console.log("Name: ", name);
      console.log("Email: ", email);
      console.log("Message: ", message);
    }}>
      <input type="text" name="name" placeholder="Name" required /><br />
      <input type="email" name="email" placeholder="Email" required /><br /> 
      <textarea name="message" placeholder="Message" required></textarea><br /> 
      
      <button type="submit">Submit</button>
    </form>
    </> 
       
  )
}

export default App