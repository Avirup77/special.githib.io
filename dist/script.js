const wrapper = document.getElementById("wrapper");
const question = document.getElementById("question");
const gif = document.getElementById("gif");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const btnGroup = document.getElementById("btn-group");

yesBtn.addEventListener("click", () => {
  question.innerHTML = "Good Girl,I know that from the beginning!❤️";
  gif.src = "https://media.giphy.com/media/UMon0fuimoAN9ueUNP/giphy.gif";

  // Hide Yes & No buttons
  btnGroup.innerHTML = `
    <button id="link-btn" style="
      background:#e94d58;
      color:white;
      border:none;
      padding:10px 20px;
      font-size:1.2em;
      border-radius:30px;
      cursor:pointer;
      box-shadow:0 2px 4px gray;
    ">
      Click Here😚
    </button>
  `;

  // Add click event to new button
  document.getElementById("link-btn").addEventListener("click", () => {
    window.open("https://avirup77.github.io/for-Anni/Valentine/", "_blank");
  });
});

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 2 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 300);



noBtn.addEventListener("mouseover", () => {
  const noBtnRect = noBtn.getBoundingClientRect();
  const maxX = window.innerWidth - noBtnRect.width;
  const maxY = window.innerHeight - noBtnRect.height;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
});
