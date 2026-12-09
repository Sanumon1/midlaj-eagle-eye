
// =========================================
// EAGLEEYE SECURITY SOLUTIONS
// Main JavaScript
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    // ELEMENTS
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");
    const backToTop = document.getElementById("backToTop");
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");


    // =====================================
    // PRELOADER
    // =====================================

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            preloader.classList.add("hide");
        }, 400);
    });


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    function closeMenu() {
        navMenu.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));

        document.body.classList.toggle("menu-open", isOpen);

    });

    // Close menu when clicking navigation links
    navLinks.forEach(link => {

        link.addEventListener("click", () => {
            closeMenu();
        });

    });

    // Close when clicking outside navigation
    document.addEventListener("click", (event) => {

        if (
            navMenu.classList.contains("open") &&
            !navMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // Close menu using Escape key
    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // =====================================
    // STICKY NAVBAR & BACK TO TOP
    // =====================================

    function handleScroll() {

        const scrollPosition = window.scrollY;

        if (scrollPosition > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        if (scrollPosition > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();


    // =====================================
    // BACK TO TOP
    // =====================================

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =====================================
    // SMOOTH SCROLL
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function(event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // ACTIVE NAVIGATION ON SCROLL
    // =====================================

    const sections = document.querySelectorAll("main section[id]");

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.getAttribute("id");

                navLinks.forEach(link => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${currentId}`
                    );

                });

            }

        });

    }, {
        rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    // =====================================
    // SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // =====================================
    // PRODUCT CARD STAGGER ANIMATION
    // =====================================

    const cardGroups = [
        ".products-grid",
        ".services-grid",
        ".brands-grid",
        ".why-features"
    ];

    cardGroups.forEach(selector => {

        const cards = document.querySelectorAll(
            `${selector} .reveal`
        );

        cards.forEach((card, index) => {

            card.style.transitionDelay = `${(index % 4) * 100}ms`;

        });

    });


    // =====================================
    // CONTACT FORM VALIDATION
    // =====================================

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        formMessage.classList.remove("error", "success");

        // Native browser validation
        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            formMessage.textContent =
                "Please check your details and complete all required fields.";

            formMessage.classList.add("error");

            return;

        }

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Additional validation
        if (!name || !phone || !message) {

            formMessage.textContent =
                "Please complete all required fields.";

            formMessage.classList.add("error");

            return;

        }

        if (name.length < 2 || name.length > 80) {

            formMessage.textContent =
                "Please enter a valid name.";

            formMessage.classList.add("error");

            return;

        }

        if (!/^[0-9+\s()-]{7,20}$/.test(phone)) {

            formMessage.textContent =
                "Please enter a valid phone number.";

            formMessage.classList.add("error");

            return;

        }

        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.classList.add("error");

            return;

        }

        if (message.length < 5 || message.length > 2000) {

            formMessage.textContent =
                "Message must contain between 5 and 2000 characters.";

            formMessage.classList.add("error");

            return;

        }

        // Prepare WhatsApp enquiry
        const whatsappNumber = "919744843444";

        const whatsappMessage =
            `Hello EagleEye Security Solutions,

I would like to make an enquiry.

Name: ${name}
Phone: ${phone}
Email: ${email || "Not provided"}

Message:
${message}`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        formMessage.textContent =
            "Your enquiry is ready. Opening WhatsApp...";

        formMessage.classList.add("success");

        // Open WhatsApp
        const whatsappWindow = window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

        if (!whatsappWindow) {

            formMessage.textContent =
                "Please allow pop-ups or use the WhatsApp button to send your enquiry.";

            formMessage.classList.remove("success");
            formMessage.classList.add("error");

            return;

        }

        contactForm.reset();

    });


    // =====================================
    // CURRENT YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // WHATSAPP QUICK ENQUIRY
    // =====================================

    const whatsappButtons = document.querySelectorAll(
        ".floating-whatsapp, .contact-whatsapp, .footer-quote"
    );

    whatsappButtons.forEach(button => {

        button.addEventListener("click", () => {

            // Native WhatsApp links handle navigation.

        });

    });


    // =====================================
    // RESPONSIVE MENU RESET
    // =====================================

    window.addEventListener("resize", () => {

        if (window.innerWidth > 850) {
            closeMenu();
        }

    });


    console.log("EagleEye Security Solutions website initialized.");

});
