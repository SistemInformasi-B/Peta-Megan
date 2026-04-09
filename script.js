document.addEventListener("DOMContentLoaded", () => {
    console.log("READY PLAYER ONE! Map Desa Paniki Baru Loaded.");

    const cards = document.querySelectorAll('.retro-card');
    
    cards.forEach(card => {
        card.addEventListener('mousedown', () => {
            card.style.transform = 'translate(8px, 8px)';
            card.style.boxShadow = '0px 0px 0px var(--black)';
        });

        card.addEventListener('mouseup', () => {
            card.style.transform = 'translate(4px, 4px)';
            card.style.boxShadow = '4px 4px 0px var(--black)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translate(0px, 0px)';
            card.style.boxShadow = '8px 8px 0px var(--black)';
        });
    });
});