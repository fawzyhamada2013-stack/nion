/* ==========================================
   Crystal Escape
   script.js
   الجزء الثاني
========================================== */

/*==========================
Mouse
==========================*/

const mouse = { x: 0, y: 0 };

window.addEventListener("mousemove", e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

/*==========================
Bullets
==========================*/

const bullets = [];

window.addEventListener("mousedown", () => {

    const angle = Math.atan2(
        mouse.y - player.y,
        mouse.x - player.x
    );

    bullets.push({
        x: player.x,
        y: player.y,
        dx: Math.cos(angle) * 8,
        dy: Math.sin(angle) * 8,
        r: 5
    });

});

/*==========================
Update Bullets
==========================*/

function updateBullets(){

    for(let i = bullets.length-1; i>=0; i--){

        const b = bullets[i];

        b.x += b.dx;
        b.y += b.dy;

        if(
            b.x < 0 ||
            b.y < 0 ||
            b.x > canvas.width ||
            b.y > canvas.height
        ){
            bullets.splice(i,1);
        }

    }

}

/*==========================
Draw Bullets
==========================*/

function drawBullets(){

    ctx.fillStyle = "yellow";

    for(const b of bullets){

        ctx.beginPath();
        ctx.arc(b.x,b.y,b.r,0,Math.PI*2);
        ctx.fill();

    }

}

/*==========================
Bullet Collision
==========================*/

function bulletCollision(){

    for(let i=bullets.length-1;i>=0;i--){

        const b = bullets[i];

        for(let j=enemies.length-1;j>=0;j--){

            const e = enemies[j];

            const d = Math.hypot(
                b.x-e.x,
                b.y-e.y
            );

            if(d < b.r + e.r){

                bullets.splice(i,1);

                e.hp--;

                if(e.hp<=0){

                    enemies.splice(j,1);

                    player.score += 100;

                    spawnEnemy();

                }

                break;

            }

        }

    }

}

/*==========================
Game State
==========================*/

function checkGameState(){

    if(player.hp<=0){

        document
        .getElementById("gameOver")
        .classList.remove("hidden");

    }

    if(player.crystals>=30){

        document
        .getElementById("victory")
        .classList.remove("hidden");

    }

}

/*==========================
Restart Buttons
==========================*/

document
.getElementById("restartBtn")
.onclick = ()=>location.reload();

document
.getElementById("playAgainBtn")
.onclick = ()=>location.reload();

/*==========================
استبدل gameLoop() بهذه النسخة
==========================*/

function gameLoop(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    updatePlayer();

    collectCrystals();

    updateEnemies();

    updateBullets();

    bulletCollision();

    drawCrystals();

    drawEnemies();

    drawBullets();

    drawPlayer();

    updateHUD();

    checkGameState();

    requestAnimationFrame(gameLoop);

}

/*==========================
ابدأ اللعبة
==========================*/

gameLoop();