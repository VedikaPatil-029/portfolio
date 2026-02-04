// GSAP Animations
gsap.from("nav", {
    y: -50,
    opacity: 0,
    duration: 1
});

gsap.from(".hero-text h2", {
    opacity: 0,
    y: 50,
    duration: 1.2,
    delay: 0.3
});

gsap.from(".hero-text p", {
    opacity: 0,
    y: 20,
    duration: 1,
    delay: 0.6
});

gsap.from(".btn", {
    opacity: 0,
    scale: 0.8,
    duration: 1,
    delay: 0.8
});

gsap.from(".about, .projects, .contact", {
    opacity: 0,
    y: 100,
    duration: 1.2,
    scrollTrigger: {
        trigger: ".about",
        start: "top 80%"
    }
});
