import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../Components/Login";
import Account from "../Components/Account";
import PrivateRouter from "../Components/PrivateRouter";
//b6
function B5() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/account"
          element={
            <PrivateRouter>
              <Account />
            </PrivateRouter>
          }
        />
      </Routes>
    </Router>
  );
}

export default B5;
