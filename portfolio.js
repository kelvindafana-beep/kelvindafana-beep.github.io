'use strict';
const interviewMode = new URLSearchParams(window.location.search).get('view') === 'interview';
if (interviewMode) {
  document.body.classList.add('interview-mode');
  document.title = 'Kudzai Dafana | Interview Portfolio';
}

const dialog = document.querySelector('#image-dialog');
const image = document.querySelector('#dialog-image');
const title = document.querySelector('#image-title');
const description = document.querySelector('#image-description');
const position = document.querySelector('#image-position');
const fullImage = document.querySelector('#full-image');
const zoomButton = document.querySelector('#zoom-image');
const imageStage = document.querySelector('.dialog-image-wrap');
const imageResolution = document.querySelector('#image-resolution');
const imageButtons = [...document.querySelectorAll('[data-image]')].filter(button =>
  !interviewMode || button.closest('#featured-system, #grow-tray-project, #connector-project, #drone-workflow')
);
const keys = imageButtons.map(button => button.dataset.image);
let current = 0;
let lastFocused = null;

function showImage(index) {
  current = (index + keys.length) % keys.length;
  const item = window.portfolioImages[keys[current]];
  imageStage.classList.remove('is-zoomed');
  imageStage.scrollTop = 0;
  imageStage.scrollLeft = 0;
  zoomButton.setAttribute('aria-pressed', 'false');
  zoomButton.textContent = 'Zoom to 100%';
  image.src = item.fullSrc || item.src;
  image.alt = item.caption;
  fullImage.href = item.fullSrc || item.src;
  imageResolution.textContent = `Original image · ${item.originalWidth.toLocaleString()} × ${item.originalHeight.toLocaleString()} pixels`;
  title.textContent = item.kind;
  description.textContent = item.caption;
  position.textContent = `${current + 1} of ${keys.length}`;
}

imageButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    lastFocused = button;
    showImage(index);
    dialog.showModal();
    document.body.classList.add('dialog-open');
  });
});
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
document.querySelector('#previous-image').addEventListener('click', () => showImage(current - 1));
document.querySelector('#next-image').addEventListener('click', () => showImage(current + 1));
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') { event.preventDefault(); showImage(current + 1); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); showImage(current - 1); }
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  if (lastFocused) lastFocused.focus({ preventScroll: true });
});
document.querySelectorAll('video').forEach(video => {
  video.addEventListener('play', () => {
    document.querySelectorAll('video').forEach(other => { if (other !== video) other.pause(); });
  });
});
document.querySelector('#print-portfolio').addEventListener('click', () => window.print());

zoomButton.addEventListener('click', () => {
  const zoomed = imageStage.classList.toggle('is-zoomed');
  zoomButton.setAttribute('aria-pressed', String(zoomed));
  zoomButton.textContent = zoomed ? 'Fit to screen' : 'Zoom to 100%';
});

image.addEventListener('click', () => zoomButton.click());
