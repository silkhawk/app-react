import { useEffect, useState } from "react";
import AlertBox from "../components/AlertBox";
import ConfirmModal from "../components/ConfirmModal";
import {
  getItems,
  createItem,
  updateItem,
  deleteItem,
  resetItemsToJson,
} from "../services/itemService";

const emptyForm = {
  nama: "",
  kategori: "",
  harga: "",
};

export default function DataMaster() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [alert, setAlert] = useState(null);
  const [targetHapus, setTargetHapus] = useState(null);

  async function loadData() {
    setLoading(true);
    try {
      const data = await getItems();
      setItems(data);
    } catch {
      setAlert({
        variant: "danger",
        title: "Gagal Memuat Data",
        message: "Terjadi kesalahan saat mengambil data barang.",
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(angka) || 0);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setForm({
      nama: item.nama || "",
      kategori: item.kategori || "",
      harga: item.harga ?? "",
    });
    setAlert(null);
  }

  function handleBatalEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const hargaAngka = Number(form.harga);
    if (!form.nama.trim()) {
      setAlert({
        variant: "warning",
        title: "Validasi Form",
        message: "Nama barang wajib diisi.",
      });
      return;
    }
    if (isNaN(hargaAngka) || hargaAngka < 0) {
      setAlert({
        variant: "warning",
        title: "Validasi Form",
        message: "Harga barang harus berupa angka 0 atau lebih.",
      });
      return;
    }

    const payload = {
      nama: form.nama.trim(),
      kategori: form.kategori.trim() || "Umum",
      harga: hargaAngka,
    };

    setSubmitting(true);
    try {
      if (editingId) {
        const updated = await updateItem(editingId, payload);
        setItems((prev) =>
          prev.map((item) => (item.id === editingId ? updated : item))
        );
        setAlert({
          variant: "success",
          title: "Data Diperbarui",
          message: `Barang "${payload.nama}" berhasil diperbarui.`,
        });
        setEditingId(null);
      } else {
        const created = await createItem(payload);
        setItems((prev) => [...prev, created]);
        setAlert({
          variant: "success",
          title: "Data Ditambahkan",
          message: `Barang "${payload.nama}" berhasil ditambahkan.`,
        });
      }
      setForm(emptyForm);
    } catch {
      setAlert({
        variant: "danger",
        title: "Gagal Menyimpan",
        message: "Terjadi kesalahan saat menyimpan data barang.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  function mintaKonfirmasiHapus(item) {
    setTargetHapus(item);
  }

  async function eksekusiHapus() {
    if (!targetHapus) return;

    setSubmitting(true);
    try {
      await deleteItem(targetHapus.id);
      setItems((prev) => prev.filter((item) => item.id !== targetHapus.id));
      if (editingId === targetHapus.id) {
        handleBatalEdit();
      }
      setAlert({
        variant: "success",
        title: "Data Dihapus",
        message: `Barang "${targetHapus.nama}" telah dihapus.`,
      });
    } catch {
      setAlert({
        variant: "danger",
        title: "Gagal Menghapus",
        message: "Terjadi kesalahan saat menghapus data barang.",
      });
    } finally {
      setSubmitting(false);
      setTargetHapus(null);
    }
  }

  async function handleResetJson() {
    setSubmitting(true);
    try {
      const dataAwal = await resetItemsToJson();
      setItems(dataAwal);
      handleBatalEdit();
      setAlert({
        variant: "info",
        title: "Reset Berhasil",
        message: "Data barang dikembalikan ke kondisi awal JSON.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Data Master Barang</h2>
        <button
          type="button"
          className="btn btn-sm btn-outline-secondary"
          onClick={handleResetJson}
          disabled={submitting}
        >
          Reset ke JSON Awal
        </button>
      </div>

      {/* Notifikasi reusable */}
      {alert && (
        <AlertBox
          variant={alert.variant}
          title={alert.title}
          message={alert.message}
          onClose={() => setAlert(null)}
        />
      )}

      {/* Form Tambah / Edit */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-white fw-semibold">
          {editingId ? "Edit Barang" : "Tambah Barang Baru"}
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-5">
              <label className="form-label">Nama Barang</label>
              <input
                type="text"
                name="nama"
                className="form-control"
                placeholder="Contoh: Keyboard Mechanical"
                value={form.nama}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Kategori</label>
              <input
                type="text"
                name="kategori"
                className="form-control"
                placeholder="Contoh: Aksesoris"
                value={form.kategori}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">Harga (Rp)</label>
              <input
                type="number"
                name="harga"
                className="form-control"
                placeholder="Contoh: 250000"
                min="0"
                value={form.harga}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 d-flex gap-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting
                  ? "Menyimpan..."
                  : editingId
                  ? "Simpan Perubahan"
                  : "Tambah Barang"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={handleBatalEdit}
                  disabled={submitting}
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Tabel Data Master */}
      <div className="card shadow-sm">
        <div className="card-header bg-white fw-semibold">Daftar Barang</div>
        <div className="card-body p-0">
          {loading ? (
            <p className="text-muted p-3 mb-0">Memuat data...</p>
          ) : (
            <table className="table table-hover table-bordered mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th style={{ width: "55px" }}>#</th>
                  <th>Nama Barang</th>
                  <th>Kategori</th>
                  <th>Harga</th>
                  <th style={{ width: "160px" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-3">
                      Belum ada data barang.
                    </td>
                  </tr>
                ) : (
                  items.map((item, idx) => (
                    <tr key={item.id}>
                      <td>{idx + 1}</td>
                      <td className="fw-medium">{item.nama}</td>
                      <td>{item.kategori || "-"}</td>
                      <td>{formatRupiah(item.harga)}</td>
                      <td>
                        <div className="d-flex gap-1">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-warning text-dark"
                            onClick={() => handleEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => mintaKonfirmasiHapus(item)}
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal Konfirmasi Hapus */}
      <ConfirmModal
        show={Boolean(targetHapus)}
        title="Konfirmasi Hapus Barang"
        message={
          targetHapus
            ? `Yakin ingin menghapus barang "${targetHapus.nama}"?`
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