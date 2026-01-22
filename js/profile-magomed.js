document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('closeBtn');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            window.location.href = 'fighters.html'; 
        });
    }
    console.log("Magomed Ankalaev Profile Ready.");
});