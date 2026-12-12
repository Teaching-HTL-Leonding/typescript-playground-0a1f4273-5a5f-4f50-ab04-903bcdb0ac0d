let player1: string = "";
let player2: string = "";

function setup() {
    createCanvas(360, 120);
    background("white");
    noStroke();
    textAlign(CENTER, CENTER);

    fill("yellow");
    rect(0, 0, width / 3, height);
    fill("blue");
    rect(width / 3, 0, width / 3, height);
    fill("red");
    rect(width * 2 / 3, 0, width / 3, height);
    fill("white");
    rect(0, height * 2 / 3, width, height / 3);

    textSize(40);
    text("🪨", width / 6, height / 3);
    text("✂️", width / 2, height / 3);
    text("📄", width - (width / 6), height / 3);

    textStyle(BOLD);
    textSize(20);
    fill("black");
    text("Kind 1 ist dran.", width / 2, height - (height / 6));

}

function mouseClicked() {

    let winner: string = "";

    if (player1 === "" && mouseY > height *2 /3) {
        player1 = "";
        fill("white");
        rect(0, height * 2 / 3, width, height / 3);
        fill("black");
        text("Kind 1 ist dran.", width / 2, height - (height / 6));
    } else if (player1 === "") {
        if (mouseX < width / 3 && mouseY < height - (height / 3)) {
            player1 = "🪨";
        } else if (mouseX < width * 2 / 3 && mouseY < height - (height / 3)) {
            player1 = "✂️";
        } else if (mouseX > width * 2 / 3 && mouseY < height - (height / 3)) {
            player1 = "📄";
        }
        fill("white");
        rect(0, height * 2 / 3, width, height / 3);
        fill("black");
        text("Kind 2 ist dran.", width / 2, height - (height / 6));
    
    }else if (player2 === "" && mouseY > height *2 /3) {
        player2 = "";
        fill("white");
        rect(0, height * 2 / 3, width, height / 3);
        fill("black");
        text("Kind 2 ist dran.", width / 2, height - (height / 6));
    } else if (player2 === "") {
        if (mouseX < width / 3 && mouseY < height - (height / 3)) {
            player2 = "🪨";
        } else if (mouseX < width * 2 / 3 && mouseY < height - (height / 3)) {
            player2 = "✂️";
        } else if(mouseX > width * 2 / 3 && mouseY < height - (height / 3)){
            player2 = "📄";
        }
        if (player1 === "🪨") {
            if (player2 === "🪨") {
                winner = "Unentschieden";
            } else if (player2 === "✂️") {
                winner = "Kind 1 gewinnt";
            } else {
                winner = "Kind 2 gewinnt";
            }
        } else if (player1 === "✂️") {
            if (player2 === "🪨") {
                winner = "Kind 2 gewinnt";
            } else if (player2 === "✂️") {
                winner = "Unentschieden";
            } else {
                winner = "Kind 1 gewinnt";
            }
        } else {
            if (player2 === "🪨") {
                winner = "Kind 1 gewinnt";
            } else if (player2 === "✂️") {
                winner = "Kind 2 gewinnt";
            } else {
                winner = "Unentschieden";
            }
        }
        fill("white");
        rect(0, height * 2 / 3, width, height / 3);
        fill("black");
        text(`${player1}-${player2} ${winner}`, width / 2, height - (height / 6));
    }
}