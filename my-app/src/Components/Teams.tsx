import { Link, Outlet } from "react-router-dom";

function Teams() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Teams</h1>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/teams" style={{ marginRight: "10px" }}>
          Danh sách đội
        </Link>
        <Link to="/teams/1" style={{ marginRight: "10px" }}>
          Team 1
        </Link>
        <Link to="/teams/2">Team 2</Link>
      </nav>
      <Outlet />
    </div>
  );
}

export default Teams;
