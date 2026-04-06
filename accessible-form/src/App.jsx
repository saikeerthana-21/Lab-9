import { useState } from "react";

function App() {
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("All fields are required");
  };

  return (
    <main>
      <h1>Contact Form</h1>

      <form onSubmit={handleSubmit}>
        
        {/* ERROR MESSAGE */}
        <p role="alert" aria-live="assertive" style={{ color: "red" }}>
          {error}
        </p>

        {/* NAME */}
        <label htmlFor="name">Full Name</label><br />
        <input id="name" type="text" required /><br /><br />

        {/* EMAIL */}
        <label htmlFor="email">Email</label><br />
        <input 
          id="email" 
          type="email" 
          required 
          aria-describedby="email-help"
        />
        <br />
        <small id="email-help">
          We will not share your email
        </small>
        <br /><br />

        {/* MESSAGE */}
        <label htmlFor="message">Message</label><br />
        <textarea id="message" rows="4" required></textarea>
        <br /><br />

        {/* BUTTON */}
        <button type="submit">Submit</button>
      </form>
    </main>
  );
}

export default App;
