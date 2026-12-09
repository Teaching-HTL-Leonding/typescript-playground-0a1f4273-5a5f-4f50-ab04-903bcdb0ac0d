function setup() {
  createCanvas(200, 200);
  background("lightblue");

  noStroke();
  fill("aqua");
  circle(0, 0, 20);

  fill("black")
  text(clickPosition, 5, 5, width -5, height -5);
}

let clickPosition: string = "0/0";

function mouseClicked() {
  background("lightblue");


  fill("lightblue");
  rect(0, 0, 200, 200);
  fill("black");
  text(clickPosition, 5, 5, width -10, height -10);
  
  fill("aqua");
  circle(mouseX, mouseY, 20);
  clickPosition = `${clickPosition}, ${round(mouseX)}/${round(mouseY)}`;
}
