import { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = ({ setIsAuth }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/auth/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Users</h1>

      <ul className="mb-4">
        {users.map((u) => (
          <li key={u.id} className="bg-white p-2 mb-2 rounded shadow">
            {u.email}
          </li>
        ))}
      </ul>

      <button
        onClick={() => setIsAuth(false)}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
