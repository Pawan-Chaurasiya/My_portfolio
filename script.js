document.addEventListener("DOMContentLoaded", function () {

    
    
    /* ===== SCROLL REVEAL ===== */
    const reveals = document.querySelectorAll('.reveal');

    function revealOnScroll(){
        let windowHeight = window.innerHeight;

        reveals.forEach((el) => {
            if(!el.classList.contains('active')){
                let elementTop = el.getBoundingClientRect().top;
                let elementVisible = 100;

                if(elementTop < windowHeight - elementVisible){
                    el.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();


    /* ===== NAV ACTIVE ===== */
    const links = document.querySelectorAll('.navbar a');
    let current = window.location.pathname.split("/").pop();

    // fix for homepage
    if(current === ""){
        current = "index.html";
    }

    links.forEach(link => {
        if(link.getAttribute("href") === current){
            link.classList.add("active");
        }
    });


    /* ===== MOBILE MENU ===== */
    const toggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if(toggle && navLinks){
        toggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }


    /* ===== CLOSE MENU ON LINK CLICK (mobile UX fix) ===== */
    const navItems = document.querySelectorAll('#nav-links a');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if(navLinks.classList.contains('active')){
                navLinks.classList.remove('active');
            }
        });
    });


    /* ===== TYPING ===== */
    const typingElement = document.getElementById("typing");

    if(typingElement){
        const text = "Pawan Chaurasiya";
        let i = 0;

        typingElement.innerHTML = ""; // prevent duplicate

        function typing(){
            if(i < text.length){
                typingElement.innerHTML += text.charAt(i);
                i++;
                setTimeout(typing, 80);
            }
        }

        typing();
    }

});






document.addEventListener("DOMContentLoaded", function () {

    const projectList = document.getElementById("project-list");
    const emptyState = document.getElementById("empty-state");

    if (!projectList || !emptyState) return;

    function checkProjects() {
        const hasProjects = projectList.querySelectorAll(".project-card").length > 0;

        if (hasProjects) {
            emptyState.style.display = "none";
            projectList.style.display = "flex";
        } else {
            emptyState.style.display = "block";
            projectList.style.display = "none";
        }
    }

    checkProjects();

});