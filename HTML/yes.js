const images = [
    "Cute Cat GIF.gif",
    "Kisses Love GIF.gif",
    "Love You Cat GIF.gif",
    "Valentines Day Love GIF.gif"
];

function spawnImage() {

    let img = document.createElement("img");

    img.src = images[Math.floor(Math.random() * images.length)];
    img.classList.add("randomPic");

    img.style.position = "absolute";
    img.style.width = "180px";
    img.style.height = "180px";
    img.style.objectFit = "cover";
    img.style.borderRadius = "20px";

    img.style.left =
        Math.random() * (window.innerWidth - 200) + "px";

    img.style.top =
        Math.random() * (window.innerHeight - 200) + "px";

    document.body.appendChild(img);

    // Remove after 4 seconds
    setTimeout(() => {
        img.remove();
    }, 4000);
}

// Spawn a new image every second
setInterval(spawnImage, 1000);
