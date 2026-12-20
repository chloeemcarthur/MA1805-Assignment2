// global variables

let rooms = ["Corridor", "Storage", "Dormitory"]; // rooms array
let selectedCamera = 0; // selected camera variable, starts on corridor

function setup() { // setup function
  
  createCanvas(windowWidth, windowHeight); // create canvas
  textFont("monospace"); // set font

}

function draw() { // draw function
   
  background(15, 15, 15); // set background color

  // game title
  fill (240); // set fill color
  textSize(width * 0.025); // set text size
  textAlign(LEFT, TOP); // set text alignment
  text ("RETURN FEED", width * 0.02, height * 0.04); // draw title

  // sidebar
  noStroke(); // no stroke
  fill (25, 25, 25); // set fill color
  rect (width * 0.02, height * 0.15, width * 0.23, height * 0.8) // draw sidebar
  
  // camera feed area
  fill (40, 40, 40); // set fill color
  rect(width * 0.27, height * 0.15, width * 0.71, height * 0.62); // draw camera feed area

  // current camera name
  fill (240); // set fill color
  textSize(width * 0.015); // set text size
  text(rooms[selectedCamera], width * 0.28, height * 0.17); // draw selected camera

}

function keyPressed() { // key pressed function

  if (key === '1') // if key 1 is pressed
  { 

    selectedCamera = 0; // set selected camera to corridor

  } 
  
  else if (key === '2') // if key 2 is pressed
  { 
    
    selectedCamera = 1; // set selected camera to storage

  }

  else if (key === '3') // if key 3 is pressed
  { 
    
    selectedCamera = 2; // set selected camera to dormitory

  }

}

function getCameraButton(i) { // get camera button function

  return {
   
    x: width * 0.04,
    y: height * 0.35 + i * height * 0.1,
    w: width * 0.19,
    h: height * 0.075 // returns an object with x, y, width, and height properties for the camera button

  };

}

function windowResized() { // window resize function 

  resizeCanvas(windowWidth, windowHeight); // resize canvas

}