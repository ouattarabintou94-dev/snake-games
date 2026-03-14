const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;

let snake = [
    {x: 9 * box, y: 9 * box}
];

let food = {
    x: Math.floor(Math.random()*19+1)*box,
    y: Math.floor(Math.random()*19+1)*box
};

let score = 0;

let direction;

document.addEventListener("keydown", changeDirection);

function changeDirection(event){

    if(event.key === "ArrowLeft" && direction !== "RIGHT"){
        direction = "LEFT";
    }
    else if(event.key === "ArrowUp" && direction !== "DOWN"){
        direction = "UP";
    }
    else if(event.key === "ArrowRight" && direction !== "LEFT"){
        direction = "RIGHT";
    }
    else if(event.key === "ArrowDown" && direction !== "UP"){
        direction = "DOWN";
    }

}

function collision(head,array){

    for(let i=0;i<array.length;i++){

        if(head.x === array[i].x && head.y === array[i].y){
            return true;
        }

    }

    return false;

}

function draw(){

    ctx.fillStyle="#222";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    for(let i=0;i<snake.length;i++){

        ctx.fillStyle = i === 0 ? "#00ff9d" : "#00c853";

        ctx.shadowColor="#00ff9d";
        ctx.shadowBlur=10;

        ctx.fillRect(snake[i].x,snake[i].y,box,box);

    }

    ctx.shadowBlur = 0;

    let time = Date.now();
    let scale = 1 + 0.1 * Math.sin(time / 200);

    ctx.save();

    ctx.translate(food.x + box/2 , food.y + box/2);
    ctx.scale(scale,scale);

    ctx.fillStyle="red";
    ctx.fillRect(-box/2,-box/2,box,box);

    ctx.restore();

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if(direction === "LEFT") snakeX -= box;
    if(direction === "UP") snakeY -= box;
    if(direction === "RIGHT") snakeX += box;
    if(direction === "DOWN") snakeY += box;

    if(snakeX === food.x && snakeY === food.y){

        score++;
        document.getElementById("score").innerText = score;

        canvas.style.boxShadow = "0 0 20px red";

        setTimeout(()=>{
            canvas.style.boxShadow = "0 0 15px #000";
        },100);

        food = {
            x: Math.floor(Math.random()*19+1)*box,
            y: Math.floor(Math.random()*19+1)*box
        };

    }else{

        snake.pop();

    }

    let newHead = {
        x: snakeX,
        y: snakeY
    };

    if(
        snakeX < 0 ||
        snakeY < 0 ||
        snakeX >= canvas.width ||
        snakeY >= canvas.height ||
        collision(newHead,snake)
    ){

        clearInterval(game);

        ctx.fillStyle="white";
        ctx.font="40px Arial";
        ctx.fillText("GAME OVER",100,200);

    }

    snake.unshift(newHead);

}

const game = setInterval(draw,200);

document.getElementById("restartBtn").addEventListener("click",function(){

    location.reload();

});