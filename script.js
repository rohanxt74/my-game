const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const box = 20;

let snake = [
    { x: 200, y: 200 }
];

let direction = "RIGHT";

let food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
};

let score = 0;
let game = null;

function drawGame() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Food
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(food.x + 10, food.y + 10, 8, 0, Math.PI * 2);
    ctx.fill();

    // Snake
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#22c55e" : "#4ade80";
        ctx.fillRect(part.x, part.y, box - 2, box - 2);
    });

    let head = {
        ...snake[0]
    };

    if (direction === "RIGHT") head.x += box;
    if (direction === "LEFT") head.x -= box;
    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;

    // Wall Wrap
    if (head.x >= canvas.width) head.x = 0;
    if (head.x < 0) head.x = canvas.width - box;
    if (head.y >= canvas.height) head.y = 0;
    if (head.y < 0) head.y = canvas.height - box;

    // Eat Food
    if (head.x === food.x && head.y === food.y) {

        score++;
        document.getElementById("score").textContent = score;

        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };

    } else {

        snake.pop();

    }

    // Self Collision
    for (let i = 1; i < snake.length; i++) {

        if (head.x === snake[i].x && head.y === snake[i].y) {

            clearInterval(game);

            alert("Game Over!\nScore : " + score);

            return;

        }

    }

    snake.unshift(head);

}

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight" && direction !== "LEFT")
        direction = "RIGHT";

    if (e.key === "ArrowLeft" && direction !== "RIGHT")
        direction = "LEFT";

    if (e.key === "ArrowUp" && direction !== "DOWN")
        direction = "UP";

    if (e.key === "ArrowDown" && direction !== "UP")
        direction = "DOWN";

});

document.getElementById("start").addEventListener("click", () => {

    if (game) clearInterval(game);

    game = setInterval(drawGame, 120);

});function changeDirection(dir){

    if(dir==="UP" && direction!=="DOWN") direction="UP";

    if(dir==="DOWN" && direction!=="UP") direction="DOWN";

    if(dir==="LEFT" && direction!=="RIGHT") direction="LEFT";

    if(dir==="RIGHT" && direction!=="LEFT") direction="RIGHT";

}