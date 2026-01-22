document.addEventListener('DOMContentLoaded', () => {
    // Fungsi Butang Tutup (X)
    const closeBtn = document.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            window.history.back(); // Hantar balik ke page Fighters Profile
        });
    }

    console.log("Profil Islam Makhachev telah dimuatkan dengan statistik Champion.");
});