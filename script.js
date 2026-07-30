let player = document.getElementById("player");
let cactus = document.getElementById("cactus");
let cactus2 = document.getElementById("cactus2");

let score = document.getElementById("score");
let record = document.getElementById("record");
let jumpButton = document.getElementById("jumpButton");

let jumping = false;

let cactusPosition = 0;
let cactus2Position = -350;

let time = 0;
let bestTime = 0;

let speed = 10;
let level = 1;


// زمان

setInterval(function(){

    time++;

    score.innerHTML = "زمان: " + time + " | مرحله: " + level;


    if(time % 10 == 0){

        level++;
        speed += 2;

        if(speed > 30){
            speed = 30;
        }

    }

},1000);




// پرش

function jump(){

    if(jumping){
        return;
    }

    jumping = true;

    player.style.bottom = "100px";


    setTimeout(function(){

        player.style.bottom = "0px";
        jumping = false;

    },400);

}



// اسپیس

document.addEventListener("keydown",function(e){

    if(e.code == "Space"){

        e.preventDefault();

        jump();

    }

});



// دکمه گوشی

if(jumpButton){

    jumpButton.onclick = function(){

        jump();

    };

}



// حرکت کاکتوس

setInterval(function(){


    cactusPosition += speed;

    cactus.style.right = cactusPosition + "px";


    if(cactusPosition > 700){

        cactusPosition = -100;

    }



    cactus2Position += speed;

    cactus2.style.right = cactus2Position + "px";


    if(cactus2Position > 700){

        cactus2Position = -500;

    }



    // برخورد

    let p = player.getBoundingClientRect();

    let c1 = cactus.getBoundingClientRect();

    let c2 = cactus2.getBoundingClientRect();



    if(

    (p.left < c1.right &&
    p.right > c1.left &&
    p.bottom > c1.top)



    ||

    (p.left < c2.right &&
    p.right > c2.left &&
    p.bottom > c2.top)

    ){


        if(time > bestTime){

            bestTime = time;

        }


        record.innerHTML = "رکورد: " + bestTime;


        alert("نوب 😂");


        time = 0;
        level = 1;
        speed = 10;


        cactusPosition = 0;
        cactus2Position = -350;


        cactus.style.right = "0px";
        cactus2.style.right = "-350px";


    }


},20);