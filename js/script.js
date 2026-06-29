/* ================= SAFE QUERY HELPER ================= */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);


/* ================= SCROLL REVEAL ================= */

const revealElements = $$(".feature_card, .pricing_card, .testimonial_card, .faq_item");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

}, {
    threshold: 0.2
});

revealElements.forEach((element) => {

    if (!element) return;

    element.classList.add("reveal");
    observer.observe(element);

});


/* ================= FAQ ACCORDION (FIXED) ================= */

const faqItems = $$(".faq_item");

faqItems.forEach((item) => {

    const answer = item.querySelector(".faq_answer");

    item.addEventListener("click", () => {

        faqItems.forEach((singleItem) => {

            const singleAnswer = singleItem.querySelector(".faq_answer");

            if (singleAnswer && singleItem !== item) {
                singleAnswer.style.display = "none";
            }

        });

        if (!answer) return;

        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }

    });

});


/* ================= COUNTER ANIMATION (SAFE) ================= */

const counters = $$(".counter");

function startCounter() {

    if (!counters.length) return;

    counters.forEach((counter) => {

        let target = Number(counter.innerText);

        if (isNaN(target)) return;

        let currentValue = 0;
        let speed = target / 80;

        let interval = setInterval(() => {

            currentValue += speed;

            if (currentValue >= target) {
                counter.innerText = target;
                clearInterval(interval);
            } else {
                counter.innerText = Math.floor(currentValue);
            }

        }, 20);

    });

}


/* metrics section (SAFE CHECK) */

const metricsSection = $(".metrics_section");

let counterStarted = false;

window.addEventListener("scroll", () => {

    if (!metricsSection) return;

    let metricsPosition = metricsSection.getBoundingClientRect().top;

    if (metricsPosition < window.innerHeight && !counterStarted) {

        startCounter();
        counterStarted = true;

    }

});


/* ================= NAVBAR SHADOW (SAFE) ================= */

const header = $(".main_header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 30) {
        header.style.boxShadow = "0px 8px 25px rgba(0,0,0,0.25)";
    } else {
        header.style.boxShadow = "none";
    }

});


/* ================= TESTIMONIAL ROTATION (SAFE) ================= */

const testimonialText = $(".testimonial_card p");
const testimonialAuthor = $(".testimonial_card h4");

const testimonialData = [

    {
        quote: "NeuroFlow completely transformed how our company handles operations.",
        author: "— David Carter"
    },

    {
        quote: "The automation features helped our team save hundreds of work hours.",
        author: "— Sarah Mitchell"
    },

    {
        quote: "An extremely powerful AI platform for growing modern businesses.",
        author: "— Michael Reynolds"
    }

];

let testimonialIndex = 0;

function rotateTestimonials() {

    if (!testimonialText || !testimonialAuthor) return;

    testimonialIndex++;

    if (testimonialIndex >= testimonialData.length) {
        testimonialIndex = 0;
    }

    testimonialText.innerText = testimonialData[testimonialIndex].quote;
    testimonialAuthor.innerText = testimonialData[testimonialIndex].author;

}

setInterval(rotateTestimonials, 4000);


/* ================= MOBILE MENU (FIXED) ================= */

const mobileButton = $(".mobile_menu"); 
const navLinks = $(".nav_links");

if (mobileButton && navLinks) {

    mobileButton.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

}


window.addEventListener("load", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        el.classList.add("active");
    });
});