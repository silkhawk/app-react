import { useState } from "react";

const initialForm = {
  namaBarang: "",
  harga: "",
  jumlah: 1,
  uangDibayar: "",
};

export default function LatihanKasir() {
  const [form, setForm] = useState(initialForm);
  const [tagihan, setTagihan] = useState(null);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleBayar(e) {
    e.preventDefault();

    const hargaAngka = Number(form.harga);
    const jumlahAngka = Number(form.jumlah);
    const uangDibayarAngka = Number(form.uangDibayar);

    if (!form.namaBarang.trim()) {
      setError("Nama barang wajib diisi.");
      return;
    }
    if (isNaN(hargaAngka) || hargaAngka <= 0) {
      setError("Harga barang harus lebih dari 0.");
      return;
    }
    if (isNaN(jumlahAngka) || jumlahAngka <= 0) {
      setError("Jumlah minimal 1.");
      return;
    }

    const totalBayar = hargaAngka * jumlahAngka;
    const adaDiskon = jumlahAngka > 1;
    const nominalDiskon = adaDiskon ? totalBayar * 0.1 : 0;
    const setelahDiskon = totalBayar - nominalDiskon;

    if (form.uangDibayar === "" || isNaN(uangDibayarAngka)) {
      setError("Uang dibayar (cash) wajib diisi.");
      return;
    }
    if (uangDibayarAngka < setelahDiskon) {
      setError(
        `Uang cash kurang dari tagihan setelah diskon (${formatRupiah(setelahDiskon)}).`
      );
      return;
    }

    setError("");
    setTagihan({
      namaBarang: form.namaBarang.trim(),
      harga: hargaAngka,
      jumlah: jumlahAngka,
      totalBayar,
      adaDiskon,
      nominalDiskon,
      setelahDiskon,
      cash: uangDibayarAngka,
      kembaliUang: uangDibayarAngka - setelahDiskon,
      waktu: new Date().toLocaleTimeString("id-ID"),
    });
  }

  function handleReset() {
    setForm(initialForm);
    setTagihan(null);
    setError("");
  }

  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka);

  return (
    <div>
      <h2 className="h4 mb-3">Latihan Kasir: Diskon & Kembalian</h2>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="alert alert-info py-2 small mb-3">
            Promo: Beli lebih dari 1 item (&gt; 1) otomatis dapat{" "}
            <strong>diskon 10%</strong>.
          </div>

          {error && (
            <div className="alert alert-danger py-2" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleBayar} className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Nama Barang</label>
              <input
                type="text"
                name="namaBarang"
                className="form-control"
                value={form.namaBarang}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">Harga Barang (Rp)</label>
              <input
                type="number"
                name="harga"
                className="form-control"
                min="0"
                value={form.harga}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-3">
              <label className="form-label">Jumlah</label>
              <input
                type="number"
                name="jumlah"
                className="form-control"
                min="1"
                value={form.jumlah}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Cash / Uang Dibayar (Rp)</label>
              <input
                type="number"
                name="uangDibayar"
                className="form-control"
                placeholder="Contoh: 200000"
                min="0"
                value={form.uangDibayar}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Bayar
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={handleReset}
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Output setelah tombol Bayar diklik */}
      {tagihan && (
        <div className="card border-success shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="badge bg-success">Struk Pembayaran</span>
              <small className="text-muted">Jam: {tagihan.waktu}</small>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Nama Barang</span>
              <strong>{tagihan.namaBarang}</strong>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Harga</span>
              <strong>{formatRupiah(tagihan.harga)}</strong>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Jumlah</span>
              <strong>{tagihan.jumlah}</strong>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Total Bayar</span>
              <strong>{formatRupiah(tagihan.totalBayar)}</strong>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">
                Setelah Diskon{" "}
                {tagihan.adaDiskon ? (
                  <span className="badge bg-warning text-dark ms-1">10%</span>
                ) : (
                  <span className="badge bg-secondary ms-1">0%</span>
                )}
              </span>
              <strong className="text-primary">
                {formatRupiah(tagihan.setelahDiskon)}
              </strong>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Cash</span>
              <strong>{formatRupiah(tagihan.cash)}</strong>
            </div>

            <div className="d-flex justify-content-between align-items-center border-top pt-2 mt-2">
              <span className="fw-bold fs-5">Kembali Uang</span>
              <span className="fw-bold fs-4 text-success">
                {formatRupiah(tagihan.kembaliUang)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}