import { useEffect, useState } from "react";
import {
  getItems,
  createItem,
  updateItem,
  deleteItem,
  resetItems,
} from "../services/itemService";

const emptyForm = { nama: "", kategori: "" };

export default function DataMaster() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  // Ambil data saat halaman pertama kali dibuka (mirip fetch data di awal)
  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    try {
      const data = await getItems();
      setItems(data);
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleEditClick(item) {
    setEditingId(item.id);
    setFormData({ nama: item.nama, kategori: item.kategori });
  }

  function handleCancelEdit() {
    setEditingId(null);
    setFormData(emptyForm);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!formData.nama.trim() || !formData.kategori.trim()) return;

    setSubmitting(true);
    try {
      if (editingId !== null) {
        const updated = await updateItem(editingId, formData);
        setItems((prev) =>
          prev.map((item) => (item.id === editingId ? updated : item))
        );
        handleCancelEdit();
      } else {
        const created = await createItem(formData);
        setItems((prev) => [...prev, created]);
        setFormData(emptyForm);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    setSubmitting(true);
    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
      if (editingId === id) {
        handleCancelEdit();
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleReset() {
    setSubmitting(true);
    try {
      const fresh = await resetItems();
      setItems(fresh);
      handleCancelEdit();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h4 mb-0">Data Master</h2>
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          onClick={handleReset}
          disabled={submitting || loading}
        >
          Reset ke JSON Awal
        </button>
      </div>

      {/* Form Tambah / Edit */}
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title h6 mb-3">
            {editingId !== null ? `Edit Data #${editingId}` : "Tambah Data Baru"}
          </h5>

          <form onSubmit={handleSubmit} className="row g-2">
            <div className="col-md-5">
              <input
                type="text"
                name="nama"
                className="form-control"
                placeholder="Nama Item"
                value={formData.nama}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-4">
              <input
                type="text"
                name="kategori"
                className="form-control"
                placeholder="Kategori"
                value={formData.kategori}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-3 d-flex gap-2">
              <button
                type="submit"
                className={`btn ${
                  editingId !== null ? "btn-warning" : "btn-primary"
                } flex-grow-1`}
                disabled={submitting}
              >
                {submitting
                  ? "Menyimpan..."
                  : editingId !== null
                  ? "Update"
                  : "Simpan"}
              </button>
              {editingId !== null && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCancelEdit}
                  disabled={submitting}
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Tabel Data */}
      {loading ? (
        <p className="text-muted">Memuat data...</p>
      ) : (
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th style={{ width: "60px" }}>#</th>
              <th>Nama Item</th>
              <th>Kategori</th>
              <th style={{ width: "170px" }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center text-muted">
                  Belum ada data.
                </td>
              </tr>
            ) : (
              items.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.nama}</td>
                  <td>{item.kategori}</td>
                  <td>
                    <div className="d-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-warning"
                        onClick={() => handleEditClick(item)}
                        disabled={submitting}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(item.id)}
                        disabled={submitting}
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
  );
}