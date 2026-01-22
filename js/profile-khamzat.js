document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('closeBtn');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            // Hantar balik ke page Fighters Profile (fighters.html)
            window.location.href = 'fighters.html'; 
        });
    }
    console.log("Khamzat Chimaev Profile Ready.");
});