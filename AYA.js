function beliProduk(nama, harga) {
    localStorage.setItem('produkDibeli', JSON.stringify({ nama, harga }));
    window.location.href = "transaksi.html";
}

function prosesTransaksi(e) {
    e.preventDefault();
    const namaProduk = document.getElementById('namaProduk').value;
    const hargaProduk = parseInt(document.getElementById('hargaProduk').value);
    const namaPembeli = document.getElementById('namaPembeli').value;
    const alamat = document.getElementById('alamat').value;
    const jumlah = parseInt(document.getElementById('jumlah').value);

    localStorage.setItem('transaksi', JSON.stringify({
        namaProduk,
        harga: hargaProduk,
        namaPembeli,
        alamat,
        jumlah
    }));

    window.location.href = "invoice.html";
}

window.onload = () => {
    const produk = JSON.parse(localStorage.getItem('produkDibeli'));
    if (produk && document.getElementById('namaProduk')) {
        document.getElementById('namaProduk').value = produk.nama;
        document.getElementById('hargaProduk').value = produk.harga;
    }
};