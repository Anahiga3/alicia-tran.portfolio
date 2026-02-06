document.addEventListener('DOMContentLoaded', () => {
    // 1. Création de la Lightbox
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    document.body.appendChild(lightbox);

    // 2. Sélection des images
    const images = document.querySelectorAll('.img-gallery');

    images.forEach(img => {
        img.addEventListener('click', (e) => {
            console.log("Clic détecté sur :", img.src); // Pour vérifier dans la console (F12)
            
            lightbox.classList.add('active');
            
            // Création de l'image agrandie
            const newImg = document.createElement('img');
            newImg.src = img.src;
            
            // Nettoyage et ajout
            while (lightbox.firstChild) {
                lightbox.removeChild(lightbox.firstChild);
            }
            lightbox.appendChild(newImg);
            
            // Bloquer le scroll
            document.body.style.overflow = 'hidden';
        });
    });

    // 3. Fermer la Lightbox
    lightbox.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});