// Test connection
console.log("BYON Blog JS is connected!");

// Contoh: Alert bila user klik pada mana-mana fighter card
document.querySelectorAll('.fighter-card').forEach(card => {
    card.addEventListener('click', () => {
        console.log("Navigating to fighter profile...");
    });
});