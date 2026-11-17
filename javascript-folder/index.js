const imageTrack = document.querySelector('.image-track');

let isDragging = false;
let startX = 0;
let startTranslateX = 0;

imageTrack.addEventListener('mousedown', (e) => {
  e.preventDefault(); // Prevents default browser image-ghost dragging
  isDragging = true;
  imageTrack.classList.add('yessir');

  // 1. Capture viewport X position on click
  startX = e.clientX;

  // 2. Read the current matrix.e position so subsequent drags don't reset to 0
  const currentTransform = window.getComputedStyle(imageTrack).transform;
  const matrix = new DOMMatrix(currentTransform === 'none' ? '' : currentTransform);
  startTranslateX = matrix.e;
});

window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;

  // 3. Calculate how far the mouse moved since mousedown
  const deltaX = e.clientX - startX;

  // 4. Read, update, and apply the DOMMatrix
  const currentTransform = window.getComputedStyle(imageTrack).transform;
  const matrix = new DOMMatrix(currentTransform === 'none' ? '' : currentTransform);
  
  matrix.e = startTranslateX + deltaX;
  imageTrack.style.transform = matrix.toString();
});

window.addEventListener('mouseup', () => {
  if (!isDragging) return;
  isDragging = false;
  imageTrack.classList.remove('yessir');
});
