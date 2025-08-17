document.addEventListener('DOMContentLoaded', function() {
  // Fade-in for sections
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, {threshold: 0.14});

  document.querySelectorAll('.section').forEach(sec => observer.observe(sec));

  // Contact form feedback (no email sending)
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      form.style.display = 'none';
      document.querySelector('.form-success').style.display = 'block';
    });
  }
});