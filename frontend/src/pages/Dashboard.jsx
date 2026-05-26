import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <div className="dashboard">
      <h1>Interview Preparation Platform</h1>

      <div className="dashboard-links">
        <Link to="/mcqs">Attempt Coding MCQs</Link>

        <Link to="/progress">Track Progress</Link>

        <Link to="/leaderboard">View Leaderboard</Link>
        <Link to="/mock-interview">AI Mock Interview</Link>
      </div>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
