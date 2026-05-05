
document.addEventListener('DOMContentLoaded', () => {

  /*Card entrance animation */
  const cards = document.querySelectorAll('.nav-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(28px)';
    card.style.transition = `opacity 0.45s ease ${i * 0.1 + 0.3}s, transform 0.45s ease ${i * 0.1 + 0.3}s`;
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 50);
  });

  /* Sidebar fade in*/
  const sidebar = document.querySelector('.sidebar');
  sidebar.style.opacity = '0';
  sidebar.style.transform = 'translateX(-20px)';
  sidebar.style.transition = 'opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s';
  setTimeout(() => {
    sidebar.style.opacity = '1';
    sidebar.style.transform = 'translateX(0)';
  }, 50);

  /* Skills: shuffle color on hover*/
  const chips = document.querySelectorAll('.skill-chip');
  const hoverColors = ['#FFE000', '#FF4E7A', '#AAFF00', '#00E5FF', '#FF006B'];
  chips.forEach(chip => {
    chip.addEventListener('mouseenter', () => {
      const color = hoverColors[Math.floor(Math.random() * hoverColors.length)];
      chip.style.borderColor = color;
      chip.style.color = color;
    });
    chip.addEventListener('mouseleave', () => {
      chip.style.borderColor = '';
      chip.style.color = '';
    });
  });

})