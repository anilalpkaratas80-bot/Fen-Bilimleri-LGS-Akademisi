document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((nav) => nav.classList.remove('active'));
    item.classList.add('active');
  });
});

document.querySelector('.start-button').addEventListener('click', () => {
  document.querySelector('.nav-item[data-view="solve"]').click();
});
