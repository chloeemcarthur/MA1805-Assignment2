// global variables

let rooms = ["Corridor", "Storage", "Dormitory"]; // rooms array
let selectedCamera = 0; // selected camera variable, starts on corridor
let trace = 0; // trace variable, starts at 0

function setup() // setup function
{ 
  
  createCanvas(windowWidth, windowHeight); // create canvas
  textFont("monospace"); // set font

}

function draw() // draw function
{ 
   
  background(15, 15, 15); // set background colour

  // game title
  
  fill (240); // set fill colour
  textSize(width * 0.025); // set text size
  textAlign(LEFT, TOP); // set text alignment
  text ("RETURN FEED", width * 0.02, height * 0.04); // draw title

  // sidebar

  noStroke(); // no stroke
  fill (25, 25, 25); // set fill colour
  rect (width * 0.02, height * 0.15, width * 0.23, height * 0.8) // draw sidebar

  // security shift instructions

  fill (240); // set fill colour
  textAlign(LEFT, TOP); // set text alignment
  textSize(width * 0.015); // set text size
  text("SECURITY SHIFT 04", width * 0.04, height * 0.2); // draw security shift instructions

  fill (180); // set fill colour

  textSize(width * 0.012); // set text size
  text("Monitor the facility.", width * 0.04, height * 0.24); // draw security shift instructions
  text("Report any anomalies.", width * 0.04, height * 0.27); // draw security shift instructions

  // camera feed area

  fill (40, 40, 40); // set fill colour
  rect(width * 0.27, height * 0.15, width * 0.71, height * 0.62); // draw camera feed area

  // current camera name

  fill (240); // set fill colour
  textSize(width * 0.015); // set text size
  text(rooms[selectedCamera], width * 0.28, height * 0.17); // draw selected camera

  // camera buttons

  for (let i =0 ; i < rooms.length; i++) // loop through rooms array
  { 
    
    let button = getCameraButton(i); // get camera button

    if (i === selectedCamera) // if button is selected
    { 
    
      fill (130, 40, 40); // set fill colour for selected button

    }

    else // if button is not selected
    {

      fill (50, 50, 50); // set fill colour for unselected button

    }

    rect(button.x, button.y, button.w, button.h); // draw camera button

    fill (240); // set fill colour for room name text
    textSize(width * 0.015);
    textAlign(CENTER, CENTER); // set text alignment

    text(rooms[i], 
      button.x + button.w / 2, 
      button.y + button.h / 2); // draw room name text

  }

  // trace meter text

  fill (240); // set fill colour
  textSize(width * 0.015); // set text size
  textAlign(LEFT, TOP); // set text alignment
  text("TRACE: " + floor(trace) + "%", 
        width * 0.04, height * 0.72); // draw trace meter text

  // trace meter background
  fill (50); // set fill colour
  rect(width * 0.04, height * 0.77,
       width * 0.19, height * 0.035); // draw trace meter background
  
  // trace meter foreground
  fill (180, 40, 40); // set fill colour
  rect (width * 0.04, height * 0.77,
        width * 0.19 * (trace / 100), height * 0.035); // draw trace meter foreground

  //report anomaly button

  let reportButton = getReportButton(); // get report button

  fill (130, 40, 40); // set fill colour
  rect(reportButton.x, reportButton.y, 
      reportButton.w, reportButton.h); // draw report button

  fill (240); // set fill colour for report button text
  textSize(width * 0.02); // set text size
  textAlign(CENTER, CENTER); // set text alignment
  
  text("REPORT ANOMALY",
       reportButton.x + reportButton.w / 2, 
       reportButton.y + reportButton.h / 2); // draw report button text
  
}

function keyPressed() // key pressed function
{ 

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

function getCameraButton(i) // get camera button function
{ 

  return {
   
    x: width * 0.04,
    y: height * 0.35 + i * height * 0.1,
    w: width * 0.19,
    h: height * 0.075 // returns an object with x, y, width, and height properties for the camera button

  };

}

function getReportButton() // get report button function
{

  return {

    x: width * 0.27,
    y: height * 0.81,
    w: width * 0.71,
    h: height * 0.14

  };

}

function mousePressed() // mouse pressed function
{

  for (let i = 0; i < rooms.length; i++) // loop through rooms array
  {

    let button = getCameraButton(i); // get camera button
    
    if 

      (mouseX > button.x &&
      mouseX < button.x + button.w &&
      mouseY > button.y &&
      mouseY < button.y + button.h) 

      {
        
        selectedCamera = i; // set selected camera to the clicked button's index

      }

  }

}

function windowResized() // window resize function 
{ 

  resizeCanvas(windowWidth, windowHeight); // resize canvas

}