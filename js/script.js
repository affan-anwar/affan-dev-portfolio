var hamburger = document.getElementById('hamburger');
var navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', function() {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});

var allNavLinks = document.querySelectorAll('.nav-links a');

allNavLinks.forEach(function(link) {
  link.addEventListener('click', function() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1
});

var revealElements = document.querySelectorAll('.reveal');

revealElements.forEach(function(el) {
  observer.observe(el);
});

var sections    = document.querySelectorAll('section[id]');
var navLinkList = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', function() {
  var currentSection = '';

  sections.forEach(function(section) {
    var sectionTop = section.offsetTop - 80;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinkList.forEach(function(link) {
    link.classList.remove('active');

    if (link.getAttribute('href') === '#' + currentSection) {
      link.classList.add('active');
    }
  });
});

var navbar = document.getElementById('navbar');

window.addEventListener('scroll', function() {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(5, 11, 24, 0.97)';
    navbar.style.borderBottomColor = 'rgba(79, 142, 247, 0.3)';
  } else {
    navbar.style.background = 'rgba(5, 11, 24, 0.85)';
    navbar.style.borderBottomColor = 'rgba(79, 142, 247, 0.15)';
  }
});

document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
  anchor.addEventListener('click', function(event) {
    var targetId = this.getAttribute('href');

    if (targetId !== '#') {
      var target = document.querySelector(targetId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

var yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}