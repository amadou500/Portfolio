// Initialisation de EmailJS
(function () {
  emailjs.init("K7yPzJSE1-_I1e6j4");
})();

document.addEventListener("DOMContentLoaded", () => {
  // Navigation Mobile
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }

  // Éléments du Pop-up Modal Expériences
  const expModal = document.getElementById("exp-modal");
  const modalLogo = document.getElementById("modal-logo");
  const modalTitle = document.getElementById("modal-title");
  const modalPoints = document.getElementById("modal-points");
  const modalTools = document.getElementById("modal-tools");
  const modalClose = document.getElementById("modal-close");

  function openExpModal(card) {
    const logo = card.getAttribute("data-logo");
    const title = card.getAttribute("data-title");
    const points = card.getAttribute("data-points").split("|");
    const tools = card.getAttribute("data-tools").split("|");

    modalLogo.src = logo;
    modalTitle.textContent = title;

    modalPoints.innerHTML = points.map((pt) => `<li>${pt}</li>`).join("");
    modalTools.innerHTML = tools.map((tl) => `<li>${tl}</li>`).join("");

    expModal.classList.add("active");
  }

  document.querySelectorAll(".exp-card").forEach((card) => {
    card.addEventListener("click", () => openExpModal(card));
  });

  if (modalClose) {
    modalClose.addEventListener("click", () => {
      expModal.classList.remove("active");
    });
  }

  if (expModal) {
    expModal.addEventListener("click", (e) => {
      if (e.target === expModal) {
        expModal.classList.remove("active");
      }
    });
  }

  // Éléments du Pop-up Modal Certification (Style Credly)
  const certModal = document.getElementById("cert-modal");
  const certBadge = document.getElementById("cert-modal-badge");
  const certTitle = document.getElementById("cert-modal-title");
  const certIssuer = document.getElementById("cert-modal-issuer");
  const certDate = document.getElementById("cert-modal-date");
  const certVerify = document.getElementById("cert-modal-verify");
  const certClose = document.getElementById("cert-modal-close");

  document.querySelectorAll(".cert-card-item").forEach((card) => {
    card.addEventListener("click", () => {
      certBadge.src = card.getAttribute("data-badge");
      certTitle.textContent = card.getAttribute("data-title");
      certIssuer.textContent = card.getAttribute("data-issuer");
      certDate.textContent = card.getAttribute("data-date");
      certVerify.href = card.getAttribute("data-verify");

      certModal.classList.add("active");
    });
  });

  if (certClose) {
    certClose.addEventListener("click", () => {
      certModal.classList.remove("active");
    });
  }

  if (certModal) {
    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) {
        certModal.classList.remove("active");
      }
    });
  }

  // Gestion de l'envoi de formulaire via EmailJS
  const contactForm = document.getElementById("contact-form");
  const submitBtn = document.getElementById("btn-submit");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      submitBtn.textContent = "SENDING...";
      submitBtn.disabled = true;

      emailjs.sendForm("service_jgxppz7", "template_pu9270d", this).then(
        function () {
          alert("Message envoyé avec succès !");
          contactForm.reset();
          submitBtn.textContent = "[SEND ME AN EMAIL]";
          submitBtn.disabled = false;
        },
        function (error) {
          alert("Échec de l'envoi du message... " + JSON.stringify(error));
          submitBtn.textContent = "[SEND ME AN EMAIL]";
          submitBtn.disabled = false;
        },
      );
    });
  }
});
