import React,{ useState } from 'react';
function App()
{
  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[message,setMessage]=useState("");
  const[resume,setResume]=useState(null);
  const[role,setRole]=useState("");
  const handleSubmit=(e)=>
  {
    e.preventDefault();
    if(!name||!email)
    {
      setMessage("Please fill in all required fields.");
      return;
    }
    else if(!/\S+@\S+\.\S+/.test(email))
    {
      setMessage("Please enter a valid email address.");
    }
    else
    {
      setMessage("Form submitted successfully!");
    }
  };
  return(
  <>
  <h1>JOb application Form</h1>
  <form onSubmit={handleSubmit}>
    <label>Name:
      <input type="text" value={name} onChange={(e)=>setName(e.target.value)} required/>
      </label>
      <br/>
      <label>Email:
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
      </label>
      <br/>
      <label>Resume:
        <input type="file" onChange={(e)=>setResume(e.target.files[0])}/>
      </label>
      <br/>
      <label>Role:
        <select value={role} onChange={(e)=>setRole(e.target.value)}>
          <option value="">Select a role</option>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="manager">Manager</option>
        </select>
      </label>
      <br/> 
      <button type="submit">Submit</button>
      </form>
      {message && <p>{message}</p>
      }
      </>
  );
}
export default App;