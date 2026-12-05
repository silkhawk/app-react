import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function MainLayout() {
  return (
    <div class="container-fluid">
      <Header />

      <div className="d-flex flex-grow-1">
        <Sidebar />
        <main className="flex-grow-1 p-4">
          <Outlet />
        </main>
      </div>

      <footer className="bg-light border-top text-center py-2 text-muted">
        Footer Aplikasi
      </footer>
    </div>
  );
}