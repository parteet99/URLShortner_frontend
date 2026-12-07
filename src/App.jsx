import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App;