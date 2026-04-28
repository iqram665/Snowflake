let snowflakes = []; // Empty array to store snowflakes

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(10, 20, 40); // Dark blue background
  
  let t = frameCount / 60; // time variable for snowflake movement

  // Adding new snowflakes every frame
  snowflakes.push(new snowflake()); 

  // Displaying all snowflakes
  for (let flake of snowflakes) {
    flake.update(t); 
    flake.display(); 
  }
}

// Snowflake class
function snowflake() {
  this.posX = random(0, width);
  this.posY = random(-50, 0);
  this.initialangle = random(0, 2 * PI);
  this.size = random(2, 5);
  this.radius = sqrt(random(pow(width / 2, 2)));

  this.update = function(time) {
    let w = 0.6; 
    let angle = w * time + this.initialangle;
    this.posX = width / 2 + this.radius * sin(angle);
    this.posY += pow(this.size, 0.5);

    // If the snowflake goes below the screen, remove it from the array
    if (this.posY > height) {
      let index = snowflakes.indexOf(this);
      snowflakes.splice(index, 1);
    }
  };

  this.display = function() {
    noStroke();
    fill(255);
    ellipse(this.posX, this.posY, this.size);
  };
}