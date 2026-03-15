// System Diagnosis (Console only for final production)
window.addEventListener("load", () => {
    if (typeof gsap === "undefined") {
        console.error("GSAP FAIL: The core GSAP library was blocked by your browser.");
    } else if (typeof ScrollSmoother === "undefined") {
        console.warn("SMOOTHER FAIL: ScrollSmoother failed to load.");
    } else {
        console.log("GSAP SUCCESS: All premium engines are running.");
    }
});

// Register Plugins
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, DrawSVGPlugin, ScrollSmoother);

// Initialize ScrollSmoother (Literal GSAP Physics)
const smoother = ScrollSmoother.create({
    wrapper: "#smooth-wrapper",
    content: "#smooth-content",
    smooth: 1.8, // Exact production weight
    effects: true,
    normalizeScroll: true
});

// 1. Flight Path & Trail Timeline
const planeTL = gsap.timeline({
    scrollTrigger: {
        trigger: ".scroll-smooth-breeze__plane-wrap",
        start: "top 75%",
        end: "bottom 25%",
        scrub: 3, // Production lag/smoothing
        invalidateOnRefresh: true
    }
});

// Setup paths for literal DrawSVG (sliding window effect)
const paths = document.querySelectorAll(".scroll-smooth-breeze__plane-path path");
gsap.set(paths, { drawSVG: "0% 0%" });

// Airplane Flight (Literal GSAP Alignment)
planeTL.to("#scroll-plane", {
    motionPath: {
        path: "#scroll-plane-path-core path",
        align: "#scroll-plane-path-core path",
        alignOrigin: [1, 0.85],
        autoRotate: true
    },
    ease: "none"
}, 0);

// Literal Trail Animation (Using REAL DrawSVGPlugin)
paths.forEach(path => {
    planeTL.to(path, {
        drawSVG: "40% 60%", 
        ease: "none",
        duration: 0.5
    }, 0);
    
    planeTL.to(path, {
        drawSVG: "95% 95%",
        ease: "none",
        duration: 0.5
    }, 0.5);
});

// 2. Wing Wobble (Independent Literal Loop)
const planeWings = [
    { selector: ".plane-wing-top", rotation: -0.3 },
    { selector: ".plane-wing-bottom", rotation: 0.3 }
];

planeWings.forEach(wing => {
    gsap.to(wing.selector, {
        rotationZ: wing.rotation,
        transformOrigin: "100% 100%",
        repeat: -1,
        yoyo: true,
        duration: 0.4,
        ease: "power1.inOut"
    });
});
