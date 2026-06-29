gsap.registerPlugin(ScrollTrigger);

/* ================= HERO ENTRANCE ================= */

gsap.from(".hero_badge", {
    opacity: 0,
    y: -30,
    duration: 1
});

gsap.from(".hero_left h1", {
    opacity: 0,
    y: 60,
    duration: 1,
    delay: 0.2
});

gsap.from(".hero_left p", {
    opacity: 0,
    y: 40,
    duration: 1,
    delay: 0.3
});

gsap.from(".hero_buttons", {
    opacity: 0,
    y: 30,
    duration: 1,
    delay: 0.4
});

gsap.from(".dashboard_wrapper", {
    opacity: 0,
    x: 80,
    duration: 1.2,
    delay: 0.3
});


/* ================= SECTION REVEAL ================= */

gsap.utils.toArray("section").forEach((section) => {

    gsap.from(section, {
        opacity: 0,
        y: 80,
        duration: 1,
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
        }
    });

});


/* ================= FEATURE CARDS STAGGER ================= */

gsap.from(".feature_card", {

    opacity: 0,
    y: 40,
    duration: 1,
    stagger: 0.15,

    scrollTrigger: {
        trigger: ".feature_grid",
        start: "top 80%"
    }
});


/* ================= PRICING ANIMATION ================= */

gsap.from(".pricing_card", {

    opacity: 0,
    y: 60,
    duration: 1,
    stagger: 0.2,

    scrollTrigger: {
        trigger: ".pricing_grid",
        start: "top 80%"
    }
});


/* ================= TESTIMONIAL ================= */

gsap.from(".testimonial_card", {

    opacity: 0,
    scale: 0.9,
    duration: 1,
    stagger: 0.2,

    scrollTrigger: {
        trigger: ".testimonial_wrapper",
        start: "top 80%"
    }
});


/* ================= CTA PULSE ================= */

gsap.from(".cta_section", {

    opacity: 0,
    y: 50,
    duration: 1,

    scrollTrigger: {
        trigger: ".cta_section",
        start: "top 85%"
    }
});


/* ================= PARALLAX EFFECT ================= */

gsap.to(".hero_section", {

    backgroundPosition: "50% 20%",

    scrollTrigger: {
        trigger: ".hero_section",
        scrub: true
    }
});