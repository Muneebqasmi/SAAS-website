document.addEventListener("DOMContentLoaded", () => {

    const cursorDot = document.querySelector(".cursor_dot");
    const cursorOutline = document.querySelector(".cursor_outline");

    if(!cursorDot || !cursorOutline){
        console.warn("Cursor elements missing in HTML");
        return;
    }

    window.addEventListener("mousemove", (e) => {

        const x = e.clientX;
        const y = e.clientY;

        cursorDot.style.left = x + "px";
        cursorDot.style.top = y + "px";

        cursorOutline.style.left = x + "px";
        cursorOutline.style.top = y + "px";

    });


    const hoverElements = document.querySelectorAll("button, a");

    hoverElements.forEach((el) => {

        el.addEventListener("mouseenter", () => {
            cursorOutline.style.width = "60px";
            cursorOutline.style.height = "60px";
        });

        el.addEventListener("mouseleave", () => {
            cursorOutline.style.width = "38px";
            cursorOutline.style.height = "38px";
        });

    });

});