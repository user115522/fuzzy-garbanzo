
function yesAnswer() {
    window.location.href = "yes.html";
}

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    // Show video
    document.getElementById("videoContainer").style.display = "block";

    // Play video
    const video = document.getElementById("myVideo");
    video.play();
});
