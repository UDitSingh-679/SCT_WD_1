window.addEventListener("scroll", function () {
  const navbar = document.getElementById("navbar");
  const message = document.getElementById("scrollMessage");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
    message.classList.add("show");
  } else {
    navbar.classList.remove("scrolled");
    message.classList.remove("show");
  }
});
