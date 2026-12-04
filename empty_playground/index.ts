function setup() {
    createCanvas(600, 600);
    background("black");

    stroke("lightblue")
    strokeWeight(2)
    line(0, height / 3, width, height / 3);
    line(0, height * 2 / 3, width, height * 2 / 3);
    line(width / 3, 0, width / 3, height);
    line(width * 2 / 3, 0, width * 2 / 3, height);

    textSize(90)
    textAlign(CENTER, CENTER)
}


let currentPlayer: string = "🎄";

function mouseClicked() {
    const isLeft: boolean = mouseX < width / 3;
    const isRight: boolean = mouseX > width * 2 / 3;

    const isTop: boolean = mouseY < height / 3;
    const isBottom: boolean = mouseY > height * 2 / 3;

    if (isLeft) {
        if (isTop) {
            text(currentPlayer, 0, 0, width / 3, height / 3);
        } else if (isBottom) {
            text(currentPlayer, 0, height * 2 / 3, width / 3, height / 3);
        } else {
            text(currentPlayer, 0, height / 3, width / 3, height / 3);
        }
    } else if (isRight) {
        if (isTop) {
            text(currentPlayer, width * 2 / 3, 0, width / 3, height / 3);
        } else if (isBottom) {
            text(currentPlayer, width * 2 / 3, height * 2 / 3, width / 3, height / 3);
        } else {
            text(currentPlayer, width * 2 / 3, height / 3, width / 3, height / 3);
        }
    } else {
        if (isTop) {
            text(currentPlayer, width / 3, 0, width / 3, height / 3);
        } else if (isBottom) {
            text(currentPlayer, width / 3, height * 2 / 3, width / 3, height / 3);
        } else {
            text(currentPlayer, width / 3, height / 3, width / 3, height / 3);
        }
    }

    if (currentPlayer === "🎄") {
        currentPlayer = "🧑‍🎄";
    } else {
        currentPlayer = "🎄"
    }
}
