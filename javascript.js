// =====================
// ELEMENTS
// =====================

const startBtn = document.getElementById("start");

const timerText = document.getElementById("time_t");
const targetText = document.getElementById("target_t");
const scoreText = document.getElementById("score_t");

const boxes = document.querySelectorAll(".numbers");

// =====================
// VARIABLES
// =====================

let score = 0;
let timer = 60;
let target = 0;

let gameRunning = false;
let interval;

// stores all numbers currently on screen
let currentNumbers = [];

// =====================
// RANDOM UNIQUE NUMBER
// =====================

function getUniqueNumber(){

    let num;

    do{

        num = Math.floor(Math.random() * 100) + 1;

    }while(currentNumbers.includes(num));

    return num;

}

// =====================
// FILL BOXES
// =====================

function fillBoxes(){

    currentNumbers = [];

    boxes.forEach(function(box){

        let num = getUniqueNumber();

        currentNumbers.push(num);

        box.innerText = num;

        box.style.backgroundColor = "#38bdf8";

    });

}

// =====================
// SET TARGET FROM SCREEN
// =====================

function setTarget(){

    let randomIndex = Math.floor(Math.random() * currentNumbers.length);

    target = currentNumbers[randomIndex];

    targetText.innerText = target;

}

// =====================
// CHANGE SINGLE BOX
// =====================

function changeBoxNumber(box){

    // remove old number from array
    const oldValue = Number(box.innerText);

    currentNumbers = currentNumbers.filter(function(num){

        return num !== oldValue;

    });

    // generate new unique number
    const newNum = getUniqueNumber();

    // add to array
    currentNumbers.push(newNum);

    // update box
    box.innerText = newNum;

}

// =====================
// START GAME
// =====================

function startGame(){

    gameRunning = true;

    score = 0;
    timer = 60;

    scoreText.innerText = score;
    timerText.innerText = timer;

    fillBoxes();

    setTarget();

    clearInterval(interval);

    interval = setInterval(function(){

        timer--;

        timerText.innerText = timer;

        if(timer <= 0){

            clearInterval(interval);

            gameRunning = false;

            alert("Game Over!\nScore: " + score);

        }

    }, 1000);

}

// =====================
// BOX CLICK EVENTS
// =====================

boxes.forEach(function(box){

    box.addEventListener("click", function(){

        if(!gameRunning) return;

        const clickedValue = Number(box.innerText);

        // =====================
        // CORRECT CLICK
        // =====================

        if(clickedValue === target){

            score += 10;

            scoreText.innerText = score;

            box.style.backgroundColor = "limegreen";

            setTimeout(function(){

                changeBoxNumber(box);

                box.style.backgroundColor = "#38bdf8";

                // target always from visible screen
                setTarget();

            }, 150);

        }

        // =====================
        // WRONG CLICK
        // =====================

        else{

            score -= 20;

            scoreText.innerText = score;

            box.style.backgroundColor = "red";

            setTimeout(function(){

                box.style.backgroundColor = "#38bdf8";

            }, 150);

        }

    });

});

// =====================
// START BUTTON
// =====================

startBtn.addEventListener("click", function(){

    startGame();

});