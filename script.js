const hoverText = document.getElementById('hoverText');
const logoImg = document.getElementById('logoImg');
const changeBtn = document.getElementById('changeBtn');

hoverText.addEventListener('mouseover', () => {
  hoverText.textContent = 'Stop hovering over me!';
});

hoverText.addEventListener('mouseout', () => {
  hoverText.textContent = 'Hover over this text.';
});

changeBtn.addEventListener('click', () => {
  logoImg.src = 'newImage.png';
});