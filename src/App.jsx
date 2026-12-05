import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import LatihanKasir from "./pages/LatihanKasir";
import Dashboard from "./pages/Dashboard";
import DataMaster from "./pages/DataMaster";
import Pengaturan from "./pages/Pengaturan";
import LatihanProps from "./pages/LatihanProps";
import LatihanReusable from "./pages/LatihanReusable";




function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/data-master" element={<DataMaster />} />
          <Route path="/pengaturan" element={<Pengaturan />} />
          <Route path="/latihan-kasir" element={<LatihanKasir />} />
          <Route path="/latihan-props" element={<LatihanProps />} />
          <Route path="/latihan-reusable" element={<LatihanReusable/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;