// =======================================================
// MOHIT KUMAR PORTFOLIO
// Main JavaScript File
// =======================================================


// ==============================
// TYPING ANIMATION
// ==============================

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
let deleting = false;

function typeWriter(){

const typing=document.getElementById("typing");

if(!typing) return;

const current=roles[roleIndex];

if(!deleting){
typing.textContent=current.substring(0,charIndex++);
}else{
typing.textContent=current.substring(0,charIndex--);
}

let speed=deleting?50:90;

if(!deleting && charIndex>current.length){
deleting=true;
speed=1500;
}

if(deleting && charIndex<0){
deleting=false;
roleIndex=(roleIndex+1)%roles.length;
speed=300;
}

setTimeout(typeWriter,speed);

}

window.addEventListener("load",typeWriter);


// ==============================
// DASHBOARD
// ==============================

function showSection(section){

const panel=document.getElementById("panel-content");

if(!panel) return;

switch(section){

case "education":

panel.innerHTML=`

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
<p>Industrial Biotechnology Internship</p>
<small>Rapture Biotech</small>
</div>

<div class="roadmap-arrow">➜</div>

<div class="roadmap-card">
<h3>2027</h3>
<p>B.Sc. Graduation</p>
<small>Kurukshetra University</small>
</div>

</div>

`;

break;

case "internship":

panel.innerHTML=`

<h2>🧪 Internship Experience</h2>

<p><strong>Company:</strong> Rapture Biotech</p>

<p><strong>Duration:</strong> One Month</p>

<p><strong>Location:</strong> Mohali</p>

<p>PCR, DNA Extraction, Gel Electrophoresis, Recombinant DNA Technology, Western Blotting, Protein Analysis and Molecular Biology Laboratory Techniques.</p>

`;

break;

case "skills":

panel.innerHTML=`

<h2>🧬 Laboratory Skills</h2>

<p>✔ PCR</p>
<p>✔ DNA Extraction</p>
<p>✔ Gel Electrophoresis</p>
<p>✔ Recombinant DNA Technology</p>
<p>✔ Western Blotting</p>
<p>✔ Protein Analysis</p>
<p>✔ Primer Design</p>
<p>✔ Bioinformatics</p>

`;

break;

case "certificates":

panel.innerHTML=`

<h2>📜 Certificates</h2>

<p>✔ Rapture Biotech Internship</p>

<p>✔ CSIR-CSIO Technical Training</p>

<p>✔ Biotechnology Laboratory Experience</p>

`;

break;

default:

panel.innerHTML="<h2>Select a section to view details.</h2>";

}

}
// ==============================
// LAB GALLERY LIGHTBOX
// ==============================

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close-lightbox");

if(lightbox && lightboxImg && closeBtn){

const images = document.querySelectorAll(".lab-card img");

images.forEach(img=>{

img.addEventListener("click",()=>{

lightbox.style.display="flex";
lightboxImg.src=img.src;
lightboxImg.alt=img.alt;

});

});

closeBtn.addEventListener("click",()=>{

lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){
lightbox.style.display="none";
}

});

}


// ==============================
// ACTIVE NAVIGATION
// ==============================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top = section.offsetTop-120;

if(window.scrollY>=top){
current=section.getAttribute("id");
}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});
// ==============================
// BACK TO TOP BUTTON
// ==============================

const topBtn = document.getElementById("topBtn");

if(topBtn){

window.addEventListener("scroll",()=>{

if(window.scrollY>300){
topBtn.style.display="block";
}else{
topBtn.style.display="none";
}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});

}


// ==============================
// SCROLL REVEAL
// ==============================

const revealItems = document.querySelectorAll(
".hero, .dashboard, .projects-section, .certificates-section, .lab-section, .statistics-section, .contact-section"
);

const revealObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){
entry.target.classList.add("show");
}

});

},{
threshold:0.15
});

revealItems.forEach(item=>{

item.classList.add("hidden");
revealObserver.observe(item);

});
