window.addEventListener('load', () => {
  const loader = document.querySelector('.loader-wrapper');

  loader.style.opacity = '0';

  setTimeout(() => {
    loader.style.display = 'none';
  }, 500);
});

// Scroll Top Button
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if(window.scrollY > 400) {
    scrollTopBtn.style.display = 'block';
  } else {
    scrollTopBtn.style.display = 'none';
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Project Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {

  button.addEventListener('click', () => {

    filterButtons.forEach(btn => btn.classList.remove('active'));

    button.classList.add('active');

    const filter = button.dataset.filter;

    projectCards.forEach(card => {

      if(filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }

    });

  });

});

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
const formMessage = document.querySelector('.form-message');

contactForm.addEventListener('submit', (e) => {

  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if(name === '' || email === '' || message === '') {
    formMessage.textContent = 'Vui lòng nhập đầy đủ thông tin.';
    formMessage.style.color = 'red';
    return;
  }

  if(!email.includes('@')) {
    formMessage.textContent = 'Email không hợp lệ.';
    formMessage.style.color = 'red';
    return;
  }

  formMessage.textContent = 'Gửi tin nhắn thành công!';
  formMessage.style.color = '#22c55e';

  contactForm.reset();
});
const reveals = document.querySelectorAll('.reveal');

function revealOnScroll() {

  reveals.forEach((element) => {

    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100) {
      element.classList.add('active');
    }

  });

}

window.addEventListener('scroll', revealOnScroll);

revealOnScroll();