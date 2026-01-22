document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('closeBtn');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            // Hantar balik ke page Fighters Profile
            window.location.href = 'fighters.html'; 
            // ATAU guna window.history.back();
        });
    }
});document.addEventListener('DOMContentLoaded', () => {
    // 1. Fungsi Butang Tutup (X)
    // Apabila diklik, ia akan hantar user balik ke senarai fighters
    const closeBtn = document.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            window.location.href = 'fighters.html'; // Ganti dengan link page senarai fighter kau
        });
    }

    // 2. Animasi Nombor Berjalan (Counter Animation)
    // Ini buat nombor stats (30, 8, 11) tu 'berlari' dari 0 sampai nilai asal
    const counters = document.querySelectorAll('.stat-value, .number');
    const speed = 200; // Semakin tinggi nombor, semakin perlahan animasi

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target') || parseInt(counter.innerText);
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target;
            }
        };
        
        // Simpan nilai asal dalam data-target sebelum start animasi
        if(!counter.getAttribute('data-target')) {
            counter.setAttribute('data-target', counter.innerText);
            counter.innerText = '0';
        }
        updateCount();
    });

    console.log("JavaScript untuk profil Khabib telah diaktifkan.");
});document.addEventListener('DOMContentLoaded', () => {
    console.log("Khabib Nurmagomedov Profile Loaded Successfully.");
});





document.addEventListener('DOMContentLoaded', () => {
    // PASTE DI SINI: Kod untuk butang tutup atau kesan khas
});