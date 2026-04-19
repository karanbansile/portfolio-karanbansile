// ===== NEW FEATURES JS =====

// MOBILE MENU
let menu = document.querySelector("#menu-icon");
let nav = document.querySelector(".navlist");

menu.onclick = () =>{
    nav.classList.toggle("active");
};


// STICKY HEADER
window.addEventListener("scroll", ()=>{
    let header = document.querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 50);
});


// ACTIVE NAV LINK
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".navlist a");

window.addEventListener("scroll", ()=>{
    let current = "";

    sections.forEach(section=>{
        let sectionTop = section.offsetTop - 100;

        if(scrollY >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link=>{
        link.classList.remove("active");
        if(link.getAttribute("href").includes(current)){
            link.classList.add("active");
        }
    });
});


// SCROLL ANIMATION
let observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll("section").forEach((el)=>{
    el.classList.add("hidden");
    observer.observe(el);
});





// ===== DARK MODE =====
const toggle = document.querySelector(".theme-toggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        toggle.textContent = "☀️";
    } else {
        toggle.textContent = "🌙";
    }
});



document.querySelectorAll(".skill-card").forEach(card => {
    card.addEventListener("click", () => {
        let bar = card.querySelector("span");
        let percent = card.querySelector(".percent");
        let width = card.getAttribute("data-width");

        bar.style.width = width;
        percent.style.opacity = "1";
    });
});


