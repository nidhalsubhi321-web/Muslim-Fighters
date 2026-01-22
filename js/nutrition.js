document.addEventListener('DOMContentLoaded', () => {
    const backBtn = document.getElementById('backBtn');
    
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            // Balik ke page Lifestyle utama
            window.location.href = 'lifestyle.html';
        });
    }
});