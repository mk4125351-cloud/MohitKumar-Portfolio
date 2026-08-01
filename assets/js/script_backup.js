const roles = [
  "Aspiring Biotechnology Research Scientist",
  "Molecular Biology Enthusiast",
  "Bioinformatics Learner",
  "Future Scientist",
  "PCR & Genomics Explorer",
  "Recombinant DNA Technology"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
  const typingElement = document.getElementById("typing");

  if (!typingElement) return;

  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typingElement.textContent = currentRole.substring(0, charIndex++);
  } else {
    typingElement.textContent = currentRole.substring(0, charIndex--);
  }

  let speed = isDeleting ? 50 : 90;

  if (!isDeleting && charIndex > currentRole.length) {
    speed = 1500;
    isDeleting = true;
  }

  if (isDeleting && charIndex < 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 300;
  }

  setTimeout(typeWriter, speed);
}
window.addEventListener("load", () => {
    typeWriter();
});
function showSection(section) {

    const panel = document.getElementById("panel-content");

    if (section === "education") {

        panel.innerHTML = `
        <h2>🎓 Education Journey</h2>

        <div class="roadmap">

            <div class="roadmap-card">
                <h3>2024</h3>
                <p>Started B.Sc. Life Sciences</p>
                <small>Sanatan Dharma College</small>
            </div>

            <div class="roadmap-arrow">➜</div>

            <div class="roadmap-card">
                <h3>2025</h3>
                <p>Industrial Internship</p>
                <small>Rapture Biotech</small>
            </div>

            <div class="roadmap-arrow">➜</div>

            <div class="roadmap-card">
                <h3>2026</h3>
                <p>Research Projects</p>
                <small>Portfolio Development</small>
            </div>

            <div class="roadmap-arrow">➜</div>

            <div class="roadmap-card">
                <h3>2027</h3>
                <p>B.Sc. Graduation</p>
                <small>Kurukshetra University</small>
            </div>

        </div>`;
    }

    else if (section === "internship") {

        panel.innerHTML = `
        <h2>🧪 Industrial Internship</h2>

        <p>Company: Rapture Biotech</p>
        <p>Duration: One Month</p>
        <p>Location: Mohali</p>
        <p>PCR, DNA Extraction, Recombinant DNA Technology, Western Blotting</p>`;
    }

    else if (section === "skills") {

        panel.innerHTML = `
        <h2>🧬 Laboratory Skills</h2>

        <p>✔ PCR</p>
        <p>✔ DNA Extraction</p>
        <p>✔ Gel Electrophoresis</p>
        <p>✔ Primer Design</p>
        <p>✔ Bioinformatics</p>
        <p>✔ Western Blotting</p>`;
    }

    else if (section === "certificates") {

        panel.innerHTML = `
        <h2>📜 Certificates</h2>

        <p>✔ Rapture Biotech Internship</p>
        <p>✔ CSIR-CSIO Training</p>
        <p>✔ Advanced Web Design</p>`;
    }

}
// Scroll Animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

    observer.observe(el);
document.querySelectorAll(".dashboard-card, .timeline-item, .card").forEach(el => {
    observer.observe(el);
});
// ================= LIGHTBOX =================

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const images = document.querySelectorAll(".lab-card img");
const closeBtn = document.querySelector(".close-lightbox");

images.forEach(img => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
    });
});

closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});
// ================= ACTIVE NAVIGATION =================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav ul li a");


    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop = section.offsetTop - 120;
const sectionHeight = section.offsetHeight;

if (pageYOffset >= sectionTop) {
current = section.getAttribute("id");
}

});

navLinks.forEach(link => {

link.classList.remove("active");

if(link.getAttribute("href") === "#" + current){
link.classList.add("active");
}

});

});
// ================= BACK TO TOP BUTTON =================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
// ================= SCROLL REVEAL =================

const hiddenElements = document.querySelectorAll(
".hero, .dashboard, .roadmap-section, .projects-section, .certificates-section, .lab-section, .statistics-section, .contact-section"
);

const observer = new IntersectionObserver((entries) => {

entries.forEach(entry => {

if(entry.isIntersecting){
entry.target.classList.add("show");
}

});

},{
threshold:0.15
});

hiddenElements.forEach(el => {

el.classList.add("hidden");
observer.observe(el);

});
