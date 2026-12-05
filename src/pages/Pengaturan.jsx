export default function Pengaturan() {
  return (
    <div>
      <h2 className="h4 mb-3">Pengaturan</h2>
      <div className="card">
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label">Nama Aplikasi</label>
            <input type="text" className="form-control" defaultValue="Aplikasi Saya" />
          </div>
          <button className="btn btn-success">Simpan Perubahan</button>
        </div>
      </div>
    </div>
  );
}