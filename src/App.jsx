import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PlanPage from "./pages/PlanPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PlanPage />} />
       
      </Routes>
    </Router>
  );
}
