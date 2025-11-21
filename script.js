var score =0;
var rnHit

function makeBubble(){
    var bubbleStore = "";
    for(i=0;i<192;i++){
        var num = Math.floor(Math.random()*10)
        bubbleStore += `<div class="bubble">${num}</div>`
    }
    document.querySelector("#pbtm").innerHTML = bubbleStore;
}

function runTimer(){
    var timer = 60;
    var timerCtrl = setInterval(function(){
        if(timer>0){
            timer--;
            document.querySelector("#timerVal").textContent= timer;
        }
        else{
            clearInterval(timerCtrl)
            document.querySelector("#pbtm").innerHTML = `<h1>Game Over</h1>`
        }
    },1000)
}

function getHit(){
    rnHit = Math.floor(Math.random()*10)
    document.querySelector("#hitVal").textContent = rnHit;
}


function increaseScore(){
    score+=10;
    document.querySelector("#scoreVal"). textContent = score;
}

document.querySelector("#pbtm").addEventListener("click", function(detl){
    var clickedNum = Number(detl.target.textContent)
    if(clickedNum == rnHit){
        increaseScore();
        makeBubble()
        getHit()
    }
})
runTimer();
makeBubble();
getHit();