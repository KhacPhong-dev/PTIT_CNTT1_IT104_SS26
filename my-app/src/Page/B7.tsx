import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Teams from "../Components/Teams";
import TeamsIndex from "../Components/TeamsIndex";
import Team from "../Components/Team";

function B7() {
  return (
    <Router>
      <Routes>
        <Route path="/teams" element={<Teams />}>
          <Route index element={<TeamsIndex />} />
          <Route path=":teamId" element={<Team />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default B7;
