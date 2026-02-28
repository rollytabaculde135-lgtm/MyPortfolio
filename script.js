/* ===============================
   SECTION SHOW / HIDE NAVIGATION
================================= */

const sections = document.querySelectorAll('#home, #projects, #about, #contacts');
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);

        sections.forEach(section => section.style.display = 'none');

        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.style.display = 'block';
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/* ===============================
   NAVBAR SHADOW ON SCROLL
================================= */
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    navbar.style.boxShadow = window.scrollY > 50 
        ? '0 8px 20px rgba(0,0,0,0.2)' 
        : '0 4px 12px rgba(0,0,0,0.1)';
});

/* ===============================
   PROJECT IMAGE MODAL
================================= */
const cards = document.querySelectorAll('.card');
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImg');
const closeBtn = document.querySelector('.close');
const nextBtn = document.querySelector('.next'); // optional
const prevBtn = document.querySelector('.prev'); // optional

let currentImages = [];
let currentIndex = 0;

cards.forEach(card => {
    card.addEventListener('click', () => {
        let images = card.getAttribute('data-images');

        if (images) {
            currentImages = images.split(',').map(i => i.trim()); // trim spaces
        } else {
            currentImages = [card.getAttribute('data-image').trim()];
        }

        currentIndex = 0;
        modal.style.display = 'flex';
        modalImg.src = currentImages[currentIndex];
    });
});

// Next button
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % currentImages.length;
        modalImg.src = currentImages[currentIndex];
    });
}

// Previous button
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
        modalImg.src = currentImages[currentIndex];
    });
}

// Close modal
closeBtn.addEventListener('click', () => modal.style.display = 'none');

// Click outside image to close
modal.addEventListener('click', e => {
    if (e.target === modal) modal.style.display = 'none';
});