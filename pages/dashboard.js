import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem("user")));
    axios.get("/api/tasks").then(res => setTasks(res.data));
  }, []);

  const completeTask = async (reward) => {
    const res = await axios.post("/api/complete-task", {
      userId: user._id,
      reward
    });

    setUser(res.data);
    localStorage.setItem("user", JSON.stringify(res.data));
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Balance: KSh {user?.balance}</p>

      {tasks.map(task => (
        <div key={task.id}>
          <p>{task.title} - {task.reward}</p>
          <button onClick={()=>completeTask(task.reward)}>Start</button>
        </div>
      ))}

      <button onClick={()=>window.location.href="https://wa.me/254111559112"}>
        Withdraw
      </button>
    </div>
  );
}