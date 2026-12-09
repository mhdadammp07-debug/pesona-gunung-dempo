
document.addEventListener("DOMContentLoaded", function () {

    // Mengambil elemen formulir
    const form = document.getElementById("formKontak");
    const hasil = document.getElementById("hasilPesan");

    // Memastikan formulir tersedia
    if (!form || !hasil) {
        return;
    }

    // Menjalankan fungsi saat formulir dikirim
    form.addEventListener("submit", function (event) {

        // Mencegah halaman dimuat ulang
        event.preventDefault();

        // Mengambil data formulir
        const nama = document.getElementById("nama").value.trim();
        const email = document.getElementById("email").value.trim();
        const subjek = document.getElementById("subjek").value;
        const pesan = document.getElementById("pesan").value.trim();

        // Memeriksa data kosong
        if (!nama || !email || !subjek || !pesan) {
            hasil.style.color = "red";
            hasil.textContent =
                "Mohon lengkapi semua formulir terlebih dahulu.";
            return;
        }

        // Memeriksa format email
        const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!polaEmail.test(email)) {
            hasil.style.color = "red";
            hasil.textContent =
                "Format email tidak valid. Periksa kembali.";
            return;
        }

        // Menampilkan pemberitahuan berhasil
        hasil.style.color = "green";
        hasil.textContent =
            "Terima kasih, " + nama +
            "! Data formulir berhasil diperiksa.";

        alert(
            "Terima kasih, " + nama +
            "! Data formulir berhasil diperiksa."
        );

    });

});
