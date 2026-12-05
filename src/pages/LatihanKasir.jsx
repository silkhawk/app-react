import { useEffect, useState } from "react";
import { getItems } from "../services/itemService";

export default function LatihanKasir() {
  const [daftarBarang, setDaftarBarang] = useState([]);
  const [loadingBarang, setLoadingBarang] = useState(true);

  const [barangTerpilih, setBarangTerpilih] = useState(null);
  const [jumlah, setJumlah] = useState(1);
  const [cash, setCash] = useState("");

  const [tagihan, setTagihan] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBarang() {
      setLoadingBarang(true);
      try {
        const data = await getItems();
        setDaftarBarang(data);
      } finally {
        setLoadingBarang(false);
      }
    }
    loadBarang();
  }, []);

  const formatRupiah = (angka) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(angka || 0);

  function handlePilihBarang(item) {
    setBarangTerpilih(item);
    setJumlah(1);
    setCash("");
    setTagihan(null);
    setError("");
  }

  function handleBayar(e) {
    e.preventDefault();

    if (!barangTerpilih) {
      setError("Silakan pilih barang dari tabel terlebih dahulu.");
      return;
    }

    const hargaSatuan = Number(barangTerpilih.harga) || 0;
    const jumlahAngka = Number(jumlah);
    const cashAngka = Number(cash);

    if (hargaSatuan <= 0) {
      setError("Harga barang belum valid. Cek data barang.");
      return;
    }
    if (isNaN(jumlahAngka) || jumlahAngka <= 0) {
      setError("Jumlah barang minimal 1.");
      return;
    }

    const totalBayar = hargaSatuan * jumlahAngka;
    const adaDiskon = jumlahAngka > 1;
    const nominalDiskon = adaDiskon ? totalBayar * 0.1 : 0;
    const setelahDiskon = totalBayar - nominalDiskon;

    if (cash === "" || isNaN(cashAngka)) {
      setError("Cash (uang dibayar) wajib diisi.");
      return;
    }
    if (cashAngka < setelahDiskon) {
      setError(
        `Cash kurang dari tagihan setelah diskon (${formatRupiah(setelahDiskon)}).`
      );
      return;
    }

    setError("");
    setTagihan({
      namaBarang: barangTerpilih.nama,
      harga: hargaSatuan,
      jumlah: jumlahAngka,
      totalBayar,
      adaDiskon,
      nominalDiskon,
      setelahDiskon,
      cash: cashAngka,
      kembaliUang: cashAngka - setelahDiskon,
      waktu: new Date().toLocaleTimeString("id-ID"),
    });
  }

  function handleReset() {
    setBarangTerpilih(null);
    setJumlah(1);
    setCash("");
    setTagihan(null);
    setError("");
  }

  return (
    <div>
      <h2 className="h4 mb-3">Latihan Kasir (Pilih Barang dari JSON)</h2>

      <div className="alert alert-info py-2 small mb-4">
        Promo: Beli lebih dari 1 item (&gt; 1) otomatis dapat{" "}
        <strong>diskon 10%</strong>.
      </div>

      {/* 1. Tabel Daftar Barang dari JSON */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-white fw-semibold">
          Daftar Barang Tersedia
        </div>
        <div className="card-body p-0">
          {loadingBarang ? (
            <p className="text-muted p-3 mb-0">Memuat daftar barang...</p>
          ) : (
            <table className="table table-hover table-bordered mb-0 align-middle">
              <thead className="table-light">
                <tr>
                  <th style={{ width: "55px" }}>#</th>
                  <th>Nama Barang</th>
                  <th>Kategori</th>
                  <th>Harga</th>
                  <th style={{ width: "110px" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {daftarBarang.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center text-muted py-3">
                      Tidak ada data barang.
                    </td>
                  </tr>
                ) : (
                  daftarBarang.map((item, idx) => {
                    const isSelected = barangTerpilih?.id === item.id;
                    return (
                      <tr
                        key={item.id}
                        className={isSelected ? "table-primary" : ""}
                      >
                        <td>{idx + 1}</td>
                        <td className="fw-medium">{item.nama}</td>
                        <td>{item.kategori || "-"}</td>
                        <td>{formatRupiah(item.harga)}</td>
                        <td>
                          <button
                            type="button"
                            className={`btn btn-sm ${
                              isSelected ? "btn-success" : "btn-outline-primary"
                            }`}
                            onClick={() => handlePilihBarang(item)}
                          >
                            {isSelected ? "Dipilih" : "Pilih"}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* 2. Detail Barang Terpilih & Form Jumlah + Cash */}
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-white fw-semibold">
          Detail & Form Pembayaran
        </div>
        <div className="card-body">
          {error && (
            <div className="alert alert-danger py-2" role="alert">
              {error}
            </div>
          )}

          {!barangTerpilih ? (
            <p className="text-muted mb-0">
              Klik tombol <strong>Pilih</strong> pada salah satu barang di tabel
              atas untuk melihat detail dan mengisi jumlah beli.
            </p>
          ) : (
            <form onSubmit={handleBayar}>
              <div className="p-3 bg-light rounded border mb-3">
                <div className="row g-2">
                  <div className="col-md-6">
                    <small className="text-muted d-block">Barang Terpilih</small>
                    <strong>{barangTerpilih.nama}</strong>
                  </div>
                  <div className="col-md-6">
                    <small className="text-muted d-block">Harga Satuan</small>
                    <strong>{formatRupiah(barangTerpilih.harga)}</strong>
                  </div>
                </div>
              </div>

              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label">Jumlah Beli</label>
                  <input
                    type="number"
                    className="form-control"
                    min="1"
                    value={jumlah}
                    onChange={(e) => setJumlah(e.target.value)}
                  />
                </div>

                <div className="col-md-4">
                  <label className="form-label">Cash / Uang Dibayar (Rp)</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Masukkan nominal cash"
                    min="0"
                    value={cash}
                    onChange={(e) => setCash(e.target.value)}
                  />
                </div>

                <div className="col-md-4 d-flex align-items-end gap-2">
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
              </div>
            </form>
          )}
        </div>
      </div>

      {/* 3. Output Setelah Klik Bayar */}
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