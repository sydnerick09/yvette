import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [data, setData] = useState({});

  const register = async () => {
    await axios.post("/api/register", data);
    alert("Registered");
    window.location.href = "/login";
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Username" onChange={e=>setData({...data, username:e.target.value})}/>
      <input placeholder="Phone" onChange={e=>setData({...data, phone:e.target.value})}/>
      <input placeholder="County" onChange={e=>setData({...data, county:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e=>setData({...data, password:e.target.value})}/>
      <button onClick={register}>Register</button>
    </div>
  );
}