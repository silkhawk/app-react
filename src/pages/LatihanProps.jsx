import { useState } from "react";
import TaskCard from "../components/TaskCard";

const initialTasks = [
  {
    id: 1,
    judul: "Latihan Props & Component React",
    kategori: "Frontend",
    estimasiBiaya: 0,
    selesai: true,
  },
  {
    id: 2,
    judul: "Beli Kabel HDMI & Mouse Cadangan",
    kategori: "Perlengkapan",
    estimasiBiaya: 170000,
    selesai: false,
  },
  {
    id: 3,
    judul: "Siapkan Demo Aplikasi Kasir",
    kategori: "Project",
    estimasiBiaya: 50000,
    selesai: false,
  },
];

export default function LatihanProps() {
  const [tasks, setTasks] = useState(initialTasks);
  const [judul, setJudul] = useState("");
  const [kategori, setKategori] = useState("Frontend");
  const [estimasiBiaya, setEstimasiBiaya] = useState("");

  function handleTambah(e) {
    e.preventDefault();
    if (!judul.trim()) return;

    const baru = {
      id: Date.now(),
      judul: judul.trim(),
      kategori,
      estimasiBiaya: Number(estimasiBiaya) || 0,
      selesai: false,
    };

    setTasks((prev) => [baru, ...prev]);
    setJudul("");
    setEstimasiBiaya("");
  }

  function handleToggleSelesai(id) {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, selesai: !item.selesai } : item
      )
    );
  }

  function handleHapusTask(id) {
    setTasks((prev) => prev.filter((item) => item.id !== id));
  }

  const jumlahSelesai = tasks.filter((t) => t.selesai).length;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Latihan Component & Props</h2>
        <span className="badge bg-primary">
          Selesai: {jumlahSelesai} / {tasks.length}
        </span>
      </div>

      {/* Form Tambah Item */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <form onSubmit={handleTambah} className="row g-2">
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Judul tugas / item..."
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
              >
                <option value="Frontend">Frontend</option>
                <option value="Project">Project</option>
                <option value="Perlengkapan">Perlengkapan</option>
              </select>
            </div>
            <div className="col-md-2">
              <input
                type="number"
                className="form-control"
                placeholder="Biaya (Rp)"
                min="0"
                value={estimasiBiaya}
                onChange={(e) => setEstimasiBiaya(e.target.value)}
              />
            </div>
            <div className="col-md-2 d-grid">
              <button type="submit" className="btn btn-primary">
                Tambah
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Daftar Komponen Anak dengan Props */}
      <div className="row g-3">
        {tasks.length === 0 ? (
          <div className="col-12">
            <div className="alert alert-light border text-center text-muted mb-0">
              Belum ada data. Tambahkan item baru di atas.
            </div>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={handleToggleSelesai}
              onHapus={handleHapusTask}
            />
          ))
        )}
      </div>
    </div>
  );
}