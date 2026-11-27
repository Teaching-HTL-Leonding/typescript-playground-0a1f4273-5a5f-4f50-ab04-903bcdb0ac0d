const textAreaHeight: number = 50;
const textAreaWidth: number = 200;

function setup() {
    createCanvas(400, 200);
    background("black");
    noStroke();

    // Oranges Rechteck
    fill("orange");
    rect(0, 0, width / 2, height / 2);

    // Grünes Rechteck
    fill("green");
    rect(width / 2, 0, width / 2, height / 2);

    // Rotes Rechteck
    fill("red");
    rect(width / 2, height / 2, width / 2, height / 2);

    // Blaues Rechteck
    fill("blue");
    rect(0, height / 2, width / 2, height / 2);

    // Schwarzer Balken
    fill("black");
    rect(width / 2 - textAreaWidth / 2, height / 2 - textAreaHeight / 2, textAreaWidth, textAreaHeight);
}

function mouseClicked() {
    // Schwarzer Balken mit Schrift
    fill("black");
    rect(width / 2 - textAreaWidth / 2, height / 2 - textAreaHeight / 2, textAreaWidth, textAreaHeight);

    // Schrift
    noStroke();
    fill("white");
    textSize(30);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);

    let message: string;

    // Linke Seite
    if (mouseX < width / 2) {
        if (mouseY < height / 2) {
            message = "Orange";
        } else {
            message = "Blue"
        }
    } else {
        // Rechte Seite
        if (mouseY < height / 2) {
            message = "Green";
        } else {
            message = "Red"
        }
    }
    text(message, width / 2, height / 2);
}

