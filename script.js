
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function createParticles() {
  const container = document.body;
  for (let i = 0; i < 80; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    let size = Math.random() * 8 + 4;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    particle.style.left = Math.random() * window.innerWidth + 'px';
    particle.style.top = window.innerHeight + 50 + 'px';
    particle.style.animationDuration = (Math.random() * 15 + 8) + 's';
    
    container.appendChild(particle);
  }
}
createParticles();