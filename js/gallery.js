document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('.img-box img');
    const overlay = document.getElementById('overlay');
    const popupImg = document.getElementById('popupImg');

    // Bila klik gambar, buka overlay
    images.forEach(img => {
        img.addEventListener('click', () => {
            overlay.style.display = 'flex';
            popupImg.src = img.src;
        });
    });

    // Bila klik overlay, tutup balik
    overlay.addEventListener('click', () => {
        overlay.style.display = 'none';
    });
});