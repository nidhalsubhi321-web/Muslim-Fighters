document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('closeBtn');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            // Hantar balik ke page Fighters Profile
            window.location.href = 'fighters.html'; 
        });
    }
    console.log("Belal Muhammad Profile Ready.");
});