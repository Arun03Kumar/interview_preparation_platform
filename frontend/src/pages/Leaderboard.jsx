import { useEffect, useState } from "react";

import { getLeaderboard } from "../services/authService";

function Leaderboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const data = await getLeaderboard();

      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Leaderboard</h2>

      {users.map((user, index) => (
        <div key={user._id} className="leaderboard-card">
          <h3>#{index + 1}</h3>

          <p>{user.name}</p>

          <p>Score: {user.score}</p>
        </div>
      ))}
    </div>
  );
}

export default Leaderboard;
