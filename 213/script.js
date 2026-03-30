
// Scroll top button
const btn = document.getElementById("topBtn");
window.onscroll = () => {
  btn.style.display = window.scrollY > 200 ? "block" : "none";
};

btn.onclick = () => window.scrollTo({top:0, behavior:'smooth'});

// Simple slider
let slides = document.querySelectorAll(".slide");
let index = 0;
setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 3000);

// Form validation
document.getElementById("contactForm")?.addEventListener("submit", e=>{
  e.preventDefault();
  alert("Message sent!");
});
