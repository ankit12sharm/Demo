// Quick View Redirect
document.querySelectorAll('.p-card').forEach(card => {
    card.addEventListener('click', () => {
        // Aap yahan apna detail page link daal sakte hain
        window.location.href = 'product-detail.html';
    });
});

// Category Scroll Functionality (Optional manual scroll)
const slider = document.querySelector('.slider-container');
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
  isDown = true;
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => { isDown = false; });
slider.addEventListener('mouseup', () => { isDown = false; });

slider.addEventListener('mousemove', (e) => {
  if(!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;
  slider.scrollLeft = scrollLeft - walk;
});