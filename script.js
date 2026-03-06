let score = 0;
let cross = true;
let musicStarted = false;

let bela_cio = document.getElementById("bela_cio");

document.onkeydown = function(e){

    if (!musicStarted) {
        bela_cio.play();
        musicStarted = true;
    }

    let player = document.querySelector('.player');

    if(e.key == "ArrowUp"){
        player.classList.add('jump');

        setTimeout(()=>{
            player.classList.remove('jump');
        },1000);
    }

    if(e.key == "ArrowRight"){
        let playerX = parseInt(window.getComputedStyle(player).getPropertyValue('left'));
        player.style.left = playerX + 50 + "px";
    }

    if(e.key == "ArrowLeft"){
        let playerX = parseInt(window.getComputedStyle(player).getPropertyValue('left'));
        player.style.left = playerX - 50 + "px";
    }

}

/* Collision detection */

setInterval(()=>{

    let player = document.querySelector('.player');
    let enemy = document.querySelector('.enemy');
    let gameOver = document.querySelector('.gameOver');

    let px = parseInt(window.getComputedStyle(player).getPropertyValue('left'));
    let py = parseInt(window.getComputedStyle(player).getPropertyValue('bottom'));

    let ex = parseInt(window.getComputedStyle(enemy).getPropertyValue('left'));
    let ey = parseInt(window.getComputedStyle(enemy).getPropertyValue('bottom'));

    let offsetX = Math.abs(px - ex);
    let offsetY = Math.abs(py - ey);

    if(offsetX < 50 && offsetY < 25){

        gameOver.style.display = "block";
        enemy.style.animation = "none";

        bela_cio.pause();
        game_over.play();

    }

    else if(offsetX < 120 && cross){

        score += 1;
        document.querySelector('.score').innerHTML = "Score: " + score;

        cross = false;

        setTimeout(()=>{
            cross = true;
        },1000);

    }


},10);
