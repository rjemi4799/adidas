const container = document.querySelector(".container");
const imageWrap = document.querySelector(".content .image");
const shoe = document.querySelector(".content .image img");
const navLinks = document.querySelectorAll("nav ul a");
const cta = document.querySelector(".cta");
const heading = document.querySelector(".content .text h2");
const paragraph = document.querySelector(".content .text p");

const collection = {
    red: {
        title: "adidas eygpt, <br> running shoes",
        copy: "adidas has many things that anybody wants,T-shirts,shoes,pants,bags & more!",
        image: "images/shoes.png"
    },
    lifestyle: {
        title: "adidas eygpt, <br> lifestyle shoes",
        copy: "Everyday classics with a comfortable fit and a style made for the streets.",
        image: "images/ayyakkabi.jpg"
    }
};

container.addEventListener("pointermove", (event) => {
    const rect = container.getBoundingClientRect();
    container.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    container.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
});

if (window.matchMedia("(pointer: fine)").matches) {
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);

    window.addEventListener("pointermove", (event) => {
        glow.animate(
            { left: `${event.clientX}px`, top: `${event.clientY}px` },
            { duration: 220, fill: "forwards" }
        );
    });

    let lastSpark = 0;
    window.addEventListener("pointermove", (event) => {
        const now = performance.now();
        if (now - lastSpark < 55) return;
        lastSpark = now;

        const spark = document.createElement("span");
        spark.className = "spark";
        spark.style.left = `${event.clientX}px`;
        spark.style.top = `${event.clientY}px`;
        spark.style.setProperty("--spark-x", `${(Math.random() - 0.5) * 38}px`);
        spark.style.setProperty("--spark-y", `${(Math.random() - 0.5) * 38}px`);
        document.body.appendChild(spark);
        spark.addEventListener("animationend", () => spark.remove());
    });
}

if (window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    imageWrap.addEventListener("pointermove", (event) => {
        const rect = imageWrap.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        shoe.style.transition = "transform 80ms linear, filter 0.35s ease";
        shoe.style.transform = `rotateY(${x * 18}deg) rotateX(${y * -14}deg) translateZ(24px)`;
        shoe.style.filter = "drop-shadow(0 34px 24px rgba(0, 0, 0, 0.42))";
    });

    imageWrap.addEventListener("pointerleave", () => {
        shoe.style.transition = "transform 500ms cubic-bezier(.2,.8,.2,1), filter 0.35s ease";
        shoe.style.transform = "rotateY(0deg) rotateX(0deg) translateZ(0)";
        shoe.style.filter = "drop-shadow(0 30px 24px rgba(0, 0, 0, 0.35))";
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();
        navLinks.forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
    });
});

let showingLifestyle = false;
cta.addEventListener("click", () => {
    showingLifestyle = !showingLifestyle;
    const selected = showingLifestyle ? collection.lifestyle : collection.red;

    heading.style.opacity = "0";
    paragraph.style.opacity = "0";
    shoe.style.opacity = "0";
    shoe.style.transform = "scale(0.86) rotateY(18deg)";

    window.setTimeout(() => {
        heading.innerHTML = selected.title;
        paragraph.textContent = selected.copy;
        shoe.src = selected.image;
        shoe.alt = showingLifestyle ? "Adidas lifestyle sneakers" : "Adidas running shoe";
        cta.querySelector("span").textContent = showingLifestyle ? "Back to running shoes" : "Discover collection";
        heading.style.opacity = "1";
        paragraph.style.opacity = "1";
        shoe.style.opacity = "1";
        shoe.style.transform = "scale(1) rotateY(0deg)";
    }, 280);
});