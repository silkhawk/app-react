import { useState } from "react";
import AlertBox from "../components/AlertBox";
import ConfirmModal from "../components/ConfirmModal";

const dataAwal = [
  { id: 1, nama: "Laporan Penjualan Harian", status: "Siap" },
  { id: 2, nama: "Draft Promo Akhir Bulan", status: "Draft" },
  { id: 3, nama: "Arsip Stok Lama", status: "Arsip" },
];

export default function LatihanReusable() {
  const [items, setItems] = useState(dataAwal);
  const [alert, setAlert] = useState(null);
  const [targetHapus, setTargetHapus] = useState(null);

  function mintaKonfirmasiHapus(item) {
    setTargetHapus(item);
  }

  function eksekusiHapus() {
    if (!targetHapus) return;

    setItems((prev) => prev.filter((row) => row.id !== targetHapus.id));
    setAlert({
      variant: "success",
      title: "Berhasil dihapus",
      message: `Item "${targetHapus.nama}" telah dihapus dari daftar.`,
    });
    setTargetHapus(null);
  }

  return (
    <div>
      <h2 className="h4 mb-3">Latihan Komponen Reusable (Alert & Modal)</h2>

      {/* Contoh AlertBox reusable */}
      {alert && (
        <AlertBox
          variant={alert.variant}
          title={alert.title}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      {/* Tombol uji berbagai variant AlertBox */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <p className="small text-muted mb-2">
            Uji <code>AlertBox</code> dengan props <code>variant</code> berbeda:
          </p>
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-sm btn-info text-white"
              onClick={() =>
                setAlert({
                  variant: "info",
                  title: "Info Sistem",
                  message: "Komponen AlertBox ini menerima props dinamis.",
                })
              }
            >
              Tampil Info
            </button>
            <button
              type="button"
              className="btn btn-sm btn-warning"
              onClick={() =>
                setAlert({
                  variant: "warning",
                  title: "Peringatan",
                  message: "Periksa kembali data sebelum diproses.",
                })
              }
            >
              Tampil Warning
            </button>
            <button
              type="button"
              className="btn btn-sm btn-danger"
              onClick={() =>
                setAlert({
                  variant: "danger",
                  title: "Terjadi Kesalahan",
                  message: "Simulasi pesan error menggunakan variant danger.",
                })
              }
            >
              Tampil Danger
            </button>
          </div>
        </div>
      </div>

      {/* Daftar data dengan tombol Hapus yang memicu ConfirmModal */}
      <div className="card shadow-sm">
        <div className="card-header bg-white fw-semibold">
          Daftar Item (Uji ConfirmModal)
        </div>
        <div className="card-body p-0">
          <table className="table table-bordered mb-0 align-middle">
            <thead className="table-light">
              <tr>
                <th style={{ width: "60px" }}>#</th>
                <th>Nama Item</th>
                <th>Status</th>
                <th style={{ width: "120px" }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center text-muted py-3">
                    Semua item sudah dihapus.
                  </td>
                </tr>
              ) : (
                items.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.nama}</td>
                    <td>
                      <span className="badge bg-secondary">{item.status}</span>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => mintaKonfirmasiHapus(item)}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Komponen Modal reusable */}
      <ConfirmModal
        show={Boolean(targetHapus)}
        title="Konfirmasi Hapus Item"
        message={
          targetHapus
            ? `Yakin ingin menghapus "${targetHapus.nama}"?`
            : ""
        }
        confirmText="Ya, Hapus"
        cancelText="Batal"
        variant="danger"
        onConfirm={eksekusiHapus}
        onCancel={() => setTargetHapus(null)}
      />
    </div>
  );
}