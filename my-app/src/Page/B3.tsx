import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Student1 from "../Components/Student1";
// ca bai 4
function B3() {
  return (
    <Router>
      <Routes>
        <Route path="/student" element={<Student1 />} />
      </Routes>
    </Router>
  );
}

export default B3;
