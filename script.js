const ratingContainer = document.querySelector('.rating-buttons');
const submitButton = document.getElementById('submit-btn');

ratingContainer.addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-rating')) {
    document.querySelector('.btn-rating.selected')?.classList.remove('selected');
    e.target.classList.add('selected');
  }
});

submitButton.addEventListener('click', () => {
  const selectedButton = document.querySelector('.btn-rating.selected');
  
  if (selectedButton) {
    document.getElementById('selected-rating').textContent = selectedButton.textContent;
    document.getElementById('rating-state').classList.add('hidden');
    document.getElementById('thank-you-state').classList.remove('hidden');
  } else {
    alert('Please select a rating before submitting!');
  }
});