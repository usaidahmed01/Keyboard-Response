let startTime;
let totalTime = 0;
let trials = 0;
let correctType = "";

function generateStimulus(){

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";

    if(Math.random() < 0.5){

        correctType = "letter";
        return letters[Math.floor(Math.random()*letters.length)];

    }else{

        correctType = "number";
        return numbers[Math.floor(Math.random()*numbers.length)];

    }
}

function startTest(){

    const stim = generateStimulus();
    document.getElementById("stimulus").innerText = stim;

    startTime = Date.now();
}

document.addEventListener("keydown",function(e){

    if(e.key === "a" || e.key === "A"){

        if(correctType === "letter"){
            recordTime();
        }

    }

    if(e.key === "l" || e.key === "L"){

        if(correctType === "number"){
            recordTime();
        }

    }

    if(e.code === "Space"){
        resetTest();
    }

});

function recordTime(){

    let endTime = Date.now();
    let reaction = endTime - startTime;

    totalTime += reaction;
    trials++;

    document.getElementById("trial").innerText = trials;

    let avg = totalTime / trials;
    document.getElementById("avg").innerText = avg.toFixed(2);

    startTest();
}

function resetTest(){

    trials = 0;
    totalTime = 0;

    document.getElementById("trial").innerText = 0;
    document.getElementById("avg").innerText = 0;
    document.getElementById("stimulus").innerText = "?";
}