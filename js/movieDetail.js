const description = document.querySelector('.movie-detail__description-text');
const toggleBtn = document.querySelector('.movie-detail__description-continue');

if (description && toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    description.classList.toggle('expanded');
    toggleBtn.textContent = description.classList.contains('expanded')
      ? "Thu gọn"
      : "...Xem thêm";
  });
}