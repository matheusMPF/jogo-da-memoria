const emojis = [
    "🐵",
    "🐵",
    "🐯",
    "🐯",
    "🦒",
    "🦒",
    "🦁",
    "🦁",
    "🐷",
    "🐷",
    "🐸",
    "🐸",
    "🐶",
    "🐶",
    "🐔",
    "🐔", 
    "🐼",
    "🐼"
]

let openCards = []
let shuffleEmojis = emojis.sort(() => (Math.random() > 0.5 ? 2 : -1));

let minutes = 0
let seconds = 0

let timerStarted = false
let interval = null

let attempts = 0

const elementMinutes = document.querySelector(".minutes")
const elementSeconds = document.querySelector(".seconds")
const elementAttempts = document.querySelector(".attempts")

const game = document.querySelector(".game");

const handleCreateGame = () => {
    game.innerHTML = "";
    

    shuffleEmojis = emojis.sort(() => (
        Math.random() > 0.5 ? 2 : -1
    ));

    for (let i = 0; i < emojis.length; i++) {
        let box = document.createElement("div");

        box.className = "item";
        box.innerHTML = shuffleEmojis[i];
        box.onclick = handleOpenCard;

        game.appendChild(box);
    }
}

handleCreateGame()

function format(value) {
    return value < 10 ? "0" + value : value
}

function handleOpenCard(){
    handleStartTimer()

    console.log(openCards)
    
    if(openCards.length < 2){
        this.classList.add("boxOpen")
        openCards.push(this)
    }

    if(openCards.length == 2){
        attempts++
        handleUpdateElementTimer()
        setTimeout(checkMatch, 500)
    }
}

const handleUpdateElementTimer = () => {
    elementSeconds.textContent = format(seconds);
    elementMinutes.textContent = format(minutes);
    elementAttempts.textContent = attempts
}

const handleResetAttempts = () => {
    attempts = 0
}

const handleStartTimer = () => {
    if(timerStarted) return;

    timerStarted = true;

    interval = setInterval(() => {
        seconds += 1
        handleUpdateElementTimer()

        if(seconds === 60){
            seconds = 0;
            minutes++
            handleUpdateElementTimer()
        }
    }, 1000)
}

const handleResetTimer = () => {
    clearInterval(interval)

    timerStarted = false
    interval = null
    seconds = 0;
    minutes = 0;
}

function checkMatch(){
    if(openCards[0].innerHTML === openCards[1].innerHTML){
        openCards[0].classList.add("boxMatch")
        openCards[1].classList.add("boxMatch")
    } else {
        openCards[0].classList.remove("boxOpen")
        openCards[1].classList.remove("boxOpen")
    }

    openCards = [];

    if(document.querySelectorAll(".boxMatch").length === emojis.length){
        clearInterval(interval);
        alert("Parabéns, você venceu!");    
    }
}

function handleResetGame () {
    handleCreateGame();
    handleResetTimer();
    handleResetAttempts();
    openCards = [];
    handleUpdateElementTimer();
}