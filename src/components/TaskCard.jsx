export default function TaskCard({ task, onToggle, onHapus }) {
  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka || 0);

  return (
    <div className="col-md-6 col-lg-4">
      <div className={`card h-100 shadow-sm ${task.selesai ? "border-success" : ""}`}>
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
            <span className="badge bg-secondary">{task.kategori}</span>
            <span
              className={`badge ${
                task.selesai ? "bg-success" : "bg-warning text-dark"
              }`}
            >
              {task.selesai ? "Selesai" : "Belum Selesai"}
            </span>
          </div>

          <h5
            className={`card-title h6 ${
              task.selesai ? "text-decoration-line-through text-muted" : ""
            }`}
          >
            {task.judul}
          </h5>

          <p className="card-text small text-muted mb-3">
            Estimasi biaya: <strong>{formatRupiah(task.estimasiBiaya)}</strong>
          </p>

          <div className="mt-auto d-flex gap-2">
            <button
              type="button"
              className={`btn btn-sm ${
                task.selesai ? "btn-outline-success" : "btn-success"
              }`}
              onClick={() => onToggle(task.id)}
            >
              {task.selesai ? "Batal Selesai" : "Tandai Selesai"}
            </button>

            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => onHapus(task.id)}
            >
              Hapus
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}