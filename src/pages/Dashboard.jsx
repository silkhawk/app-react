export default function Dashboard() {
  return (
    <div>
      <h2 className="h4 mb-3">Dashboard</h2>
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card text-bg-primary">
            <div className="card-body">
              <h5 className="card-title">Total Pengguna</h5>
              <p className="card-text fs-3 fw-bold">120</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-bg-success">
            <div className="card-body">
              <h5 className="card-title">Data Aktif</h5>
              <p className="card-text fs-3 fw-bold">45</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}