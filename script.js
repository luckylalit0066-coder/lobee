const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const success = document.getElementById("success");

let yesScale = 1;

function moveNoButton() {

    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 80;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";

    yesScale += 0.1;
    yesBtn.style.transform = `scale(${yesScale})`;
}

noBtn.addEventListener("mouseover", moveNoButton);

noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
});

yesBtn.addEventListener("click", () => {

    document.querySelector(".buttons").style.display = "none";

    success.classList.remove("hidden");

    createConfetti();
});

function createConfetti(){

    for(let i=0;i<150;i++){

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";
        heart.style.left = Math.random()*100 + "vw";
        heart.style.top = "-20px";
        heart.style.fontSize = (Math.random()*20+15)+"px";

        document.body.appendChild(heart);

        const duration = Math.random()*3000 + 2000;

        heart.animate([
            {transform:"translateY(0px)"},
            {transform:`translateY(${window.innerHeight+200}px)`}
        ],{
            duration:duration
        });

        setTimeout(()=>{
            heart.remove();
        },duration);
    }
}