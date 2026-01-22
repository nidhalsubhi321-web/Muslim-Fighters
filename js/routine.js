document.addEventListener('DOMContentLoaded', () => {
    const backBtn = document.getElementById('backBtn');
    
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            // Ini akan hantar kau balik ke page Lifestyle utama
            window.location.href = 'lifestyle.html';
        });
    }
});