document.addEventListener('DOMContentLoaded', () => {

    // Image Gallery Data
    const images = [
        "IMG_20251124_105340.jpg", "IMG_20251124_105351.jpg", "IMG_20251124_105400.jpg",
        "IMG_20251124_105412.jpg", "IMG_20251124_105453.jpg", "IMG_20251124_105501.jpg",
        "IMG_20251124_105509.jpg", "IMG_20251124_105530.jpg", "IMG_20251124_105601.jpg",
        "IMG_20251124_105610.jpg", "IMG_20251124_105619.jpg", "IMG_20251124_105632.jpg",
        "IMG_20251124_110406.jpg", "IMG_20251124_110457.jpg", "IMG_20251124_110539.jpg",
        "IMG_20251124_110745.jpg", "IMG_20251124_110927.jpg", "IMG_20251124_110940.jpg",
        "IMG_20251124_111834.jpg", "IMG_20251124_111854.jpg", "IMG_20251124_112059.jpg",
        "IMG_20251124_112145.jpg", "IMG_20251124_112207.jpg", "IMG_20251124_112336.jpg",
        "IMG_20251124_112513.jpg", "IMG_20251124_112756.jpg", "IMG_20251128_102058.jpg",
        "IMG_20251128_102328.jpg", "IMG_20251128_102350.jpg", "IMG_20251128_102419.jpg",
        "IMG_20251128_102453.jpg", "IMG_20251128_102505.jpg", "IMG_20251128_102522.jpg",
        "IMG_20251128_102605.jpg", "IMG_20251128_102624.jpg", "IMG_20251130_104241.jpg",
        "Picsart_25-11-24_12-25-27-010.jpg"
    ];

    const galleryPreview = document.getElementById('gallery-preview');
    const modalGalleryGrid = document.getElementById('modal-gallery-grid');
    const modal = document.getElementById('gallery-modal');
    const viewGalleryBtn = document.getElementById('view-gallery-btn');
    const closeModal = document.querySelector('.close-modal');

    // Lightbox Elements
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCounter = document.querySelector('.lightbox-counter');
    const closeLightboxBtn = document.querySelector('.close-lightbox');
    const prevBtn = document.querySelector('.lightbox-nav.prev');
    const nextBtn = document.querySelector('.lightbox-nav.next');
    let currentImageIndex = 0;

    // 1. Load Preview Images (First 6)
    images.slice(0, 6).forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-thumb';
        item.innerHTML = `<img src="Images/${image}" alt="Product Preview" loading="lazy">`;

        // Click opens Lightbox directly
        item.addEventListener('click', () => openLightbox(index));

        galleryPreview.appendChild(item);
    });

    // 2. Load All Images into Modal Grid
    images.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'modal-gallery-item';
        item.innerHTML = `<img src="Images/${image}" alt="Product Full" loading="lazy">`;

        // Click opens Lightbox directly
        item.addEventListener('click', () => openLightbox(index));

        modalGalleryGrid.appendChild(item);
    });

    // --- MODAL LOGIC (Grid View) ---
    viewGalleryBtn.addEventListener('click', () => {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close Modal on Background Click
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // --- LIGHTBOX LOGIC (Single Image View) ---
    function openLightbox(index) {
        currentImageIndex = index;
        updateLightboxImage();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock scroll
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        lightboxImg.classList.remove('zoomed'); // Reset zoom
        // Only unlock scroll if modal is NOT open
        if (modal.style.display !== 'block') {
            document.body.style.overflow = 'auto';
        }
    }

    function updateLightboxImage() {
        lightboxImg.style.opacity = '0';
        setTimeout(() => {
            lightboxImg.src = `Images/${images[currentImageIndex]}`;
            lightboxCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
            lightboxImg.style.opacity = '1';
        }, 200);
    }

    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightboxImage();
        lightboxImg.classList.remove('zoomed');
    }

    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightboxImage();
        lightboxImg.classList.remove('zoomed');
    }

    // Lightbox Controls
    closeLightboxBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showNextImage(); });
    prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showPrevImage(); });

    // Zoom Toggle
    lightboxImg.addEventListener('click', (e) => {
        e.stopPropagation();
        lightboxImg.classList.toggle('zoomed');
    });

    // Close on Background Click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-container')) {
            closeLightbox();
        }
    });

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNextImage();
        if (e.key === 'ArrowLeft') showPrevImage();
    });

    // Save Contact (vCard) Functionality
    document.getElementById('save-contact-btn').addEventListener('click', () => {
        const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:Maruti Industries
ORG:Maruti Industries
TEL;TYPE=WORK,VOICE:+917016932482
EMAIL;TYPE=WORK:marutiind1980@gmail.com
ADR;TYPE=WORK:;;B-49 Nakshatra Ind. Hub, Bakrol Gatrad Road, Nr. Sadhimata Temple;Bakrol (Bujarang);Ahmedabad;382430;India
// URL:https://www.marutiindustries.com
NOTE:Mfg Of Elevators Parts & Sheet Metal Parts | Specialist: Zinc Plating
END:VCARD`;

        const blob = new Blob([vCardData], { type: 'text/vcard' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = 'Maruti_Industries.vcf';
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    });
});
