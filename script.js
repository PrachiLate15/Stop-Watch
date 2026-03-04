let displayTime = document.querySelector(".displayTime");
let start = document.getElementById("start");
let stopbtn = document.getElementById("stop");
let reset = document.getElementById("reset");
let msec = 0;
let secs = 0;
let min = 0;
let timerid = null;

start.addEventListener('click', function(){
    if(timerid !== null){
        clearInterval(timerid);
    }
    timerid = setInterval(startTime, 10);
});
stopbtn.addEventListener('click', function(){
    
        clearInterval(timerid);
   
});
reset.addEventListener('click', function(){
   
        clearInterval(timerid);
        displayTime.innerHTML = `00:00:00`;
   
})

function startTime(){
    msec++;
    if(msec == 100){
        msec = 0;
        secs++;
        if(secs ==60){
            secs = 0;
            min++
        }
    }

    let msecString = msec<10? `0${msec}`:msec;
    let minsecString = min<10? `0${min}`:min;
    let secString = secs<10? `0${secs}`:secs;

    displayTime.innerHTML = `${minsecString}: ${secString}: ${msecString}`;
}