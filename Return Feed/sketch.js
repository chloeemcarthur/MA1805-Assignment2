// global variables

let rooms = ["Corridor", "Storage", "Dormitory"]; // rooms array
let selectedCamera = 0; // selected camera variable, starts on corridor
let trace = 0; // trace variable, starts at 0
let cameraTime = 0; // time spent watching the current camera, starts at 0
let safeTime = 5; // number of seconds before trace increases, set to 5 seconds
let traceRate = 4; // rate at which trace increases, set to 4% per second
let anomalyActive = false; // whether an anomaly is present, starts false
let anomalyRoom = -1; // index of the room with an anomaly, starts at -1 (no anomaly)
let anomalyTime = 0; // time since the last anomaly appeared or was cleared, starts at 0
let anomalyInterval = 10; // time between anomalies, set to 10 seconds
let anomalyDuration = 15; // seconds before an anomaly is missed, set to 15
let correctReports = 0; // number of correct anomaly reports, starts at 0
let incorrectReports = 0; // number of incorrect anomaly reports, starts at 0 
let missedReports = 0; // number of missed anomaly reports, starts at 0
let shiftTime = 120; // length of the security shift in seconds, set to 120 seconds
let gameState = "start"; // game state variable, starts as "start"
let roomImages = []; // array containing normal room images
let anomalyImages = []; // array containing anomalous room images
let reportFeedback = "AWAITING REPORT"; // latest anomaly report status
let operatorImage; // image displayed when the operator is detected

function preload() // preload function
{

  // load normal room images 
  
  roomImages[0] = loadImage("assets/corridor.png"); // load normal corridor image
  roomImages[1] = loadImage("assets/storage.png"); // load normal storage image
  roomImages[2] = loadImage("assets/dormitory.png"); // load normal dormitory image

  // load anomalous room images

  anomalyImages[0] = loadImage("assets/corridor_anomaly.png"); // load anomalous corridor image
  anomalyImages[1] = loadImage("assets/storage_anomaly.png"); // load anomalous storage image
  anomalyImages[2] = loadImage("assets/dormitory_anomaly.png"); // load anomalous dormitory image

  // load operator image

  operatorImage = loadImage("assets/operator.png");

} // end of preload

function setup() // setup function
{ 
  
  createCanvas(windowWidth, windowHeight); // create canvas
  textFont("monospace"); // set font
  noSmooth(); // prevent image smoothing on pixel art

} // end of setup

function draw() // draw function
{ 
   
  // display the start screen before the game begins

  if (gameState === "start")
  {

    drawStartScreen(); // draw start screen
    return; // terminate this function

  } // end of if statement

  // check if the game is over

  if (gameState !== "playing") // if the game state is not "playing"
  {

    drawEnding(); // draw the ending screen
    return; // exit the draw function

  } // end of if statement

  // calculate the time spent watching the current camera

  cameraTime += deltaTime / 1000; // increment camera time by deltaTime in seconds

  // increase trace if the camera has been watched for too long
  
  if (cameraTime > safeTime) // if camera time exceeds safe time
  {

    trace += traceRate * (deltaTime / 1000); // increment trace according to elapsed time

  } // end of if statement

  // calculate time until the next anomaly

  anomalyTime += deltaTime / 1000; // increment anomaly time by deltaTime in seconds

  // spawn an anomaly if there is no anomaly active

  if (anomalyActive === false && anomalyTime >= anomalyInterval) // if no anomaly is active and anomaly time exceeds or equals anomaly interval
  {

    spawnAnomaly(); // spawn an anomaly

  } // end of if statement

  // check if an active anomaly has been missed

  if (anomalyActive === true && anomalyTime >= anomalyDuration) // if an anomaly is active and anomaly time exceeds or equals anomaly duration
  {

    missedReports++; // increment missed reports
    trace += 25; // increase trace by 25%
    reportFeedback = "ANOMALY MISSED"; // give feedback

    clearAnomaly(); // clear the anomaly

    console.log("Anomaly missed! Total missed reports: " + missedReports); // log missed report to console

  } // end of if statement

  trace = constrain(trace, 0, 100); // constrain trace between 0 and 100

  // decrease the remaining shift time

  shiftTime -= deltaTime / 1000; // decrement shift time by deltaTime in seconds

  shiftTime = max(shiftTime, 0); // prevent shift time from going below 0

  // check if the player has been detected

  if (trace >= 100) // if trace exceeds or equals 100
  {

    gameState = "detected"; // set game state to "detected"

  } // end of if statement

  // check if the player has completed their shift

  else if (shiftTime <= 0) // if shift time is less than or equal to 0
  {

    gameState = "complete"; // set game state to "complete"

  } // end of else if statement

  background(15); // set background colour

  // game title
  
  fill(240); // set fill colour
  textSize(width * 0.025); // set text size
  textAlign(LEFT, TOP); // set text alignment
  text("RETURN FEED", width * 0.02, height * 0.04); // draw title

  // display remaining shift time

  fill(240); // set fill colour
  textSize(width * 0.015); // set text size
  textAlign(RIGHT, TOP); // set text alignment

  text("TIME REMAINING: " + ceil(shiftTime) + "s",
       width * 0.98, height * 0.04); // draw remaining shift time

  // sidebar

  noStroke(); // no stroke
  fill(25, 25, 25); // set fill colour
  rect(width * 0.02, height * 0.15, width * 0.23, height * 0.8); // draw sidebar

  // security shift instructions

  fill(240); // set fill colour
  textAlign(LEFT, TOP); // set text alignment
  textSize(width * 0.015); // set text size
  text("SECURITY SHIFT 04", width * 0.04, height * 0.2); // draw security shift instructions

  fill(180); // set fill colour

  textSize(width * 0.012); // set text size
  text("Monitor the facility.", width * 0.04, height * 0.24); // draw security shift instructions
  text("Report any anomalies.", width * 0.04, height * 0.27); // draw security shift instructions

  // camera feed area

  fill(40, 40, 40); // set fill colour
  rect(width * 0.27, height * 0.15, width * 0.71, height * 0.62); // draw camera feed area

  drawCameraFeed();

  // current camera name

  fill(240); // set fill colour
  textSize(width * 0.015); // set text size
  text(rooms[selectedCamera], width * 0.28, height * 0.17); // draw selected camera

  // camera buttons

  for (let i = 0; i < rooms.length; i++) // loop through rooms array
  { 
    
    let button = getCameraButton(i); // get camera button

    if (i === selectedCamera) // if button is selected
    { 
    
      fill(130, 40, 40); // set fill colour for selected button

    } // end of if statement

    else // if button is not selected
    {

      fill(50, 50, 50); // set fill colour for unselected button

    } // end of else statement

    rect(button.x, button.y, button.w, button.h); // draw camera button

    fill(240); // set fill colour for room name text
    textSize(width * 0.015);
    textAlign(CENTER, CENTER); // set text alignment

    text(rooms[i], 
      button.x + button.w / 2, 
      button.y + button.h / 2); // draw room name text

  } // end of for loop

  // trace meter text

  fill(240); // set fill colour
  textSize(width * 0.015); // set text size
  textAlign(LEFT, TOP); // set text alignment
  text("TRACE: " + floor(trace) + "%", 
        width * 0.04, height * 0.72); // draw trace meter text

  // trace meter background
  fill(50); // set fill colour
  rect(width * 0.04, height * 0.77,
       width * 0.19, height * 0.035); // draw trace meter background
  
  // trace meter foreground
  fill(180, 40, 40); // set fill colour
  rect(width * 0.04, height * 0.77,
        width * 0.19 * (trace / 100), height * 0.035); // draw trace meter foreground

  // display latest report status

  fill(180); // set fill
  textSize(width * 0.012); // set text size
  textAlign(LEFT, TOP);

  text("STATUS:", width * 0.04, height * 0.84);
  text(reportFeedback, width * 0.04, height * 0.88);

  // report anomaly button

  let reportButton = getReportButton(); // get report button

  fill(130, 40, 40); // set fill colour
  rect(reportButton.x, reportButton.y, 
      reportButton.w, reportButton.h); // draw report button

  fill(240); // set fill colour for report button text
  textSize(width * 0.02); // set text size
  textAlign(CENTER, CENTER); // set text alignment
  
  text("REPORT ANOMALY",
       reportButton.x + reportButton.w / 2, 
       reportButton.y + reportButton.h / 2); // draw report button text
  
} // end of draw

function keyPressed() // key pressed function
{ 

  if (gameState !== "playing") // if game state is not "playing"
  {

    return; // terminate this function

  } // end of if statement


  if (key === "1") // if key 1 is pressed
  { 

    switchCamera(0); // set selected camera to corridor

  } // end of if statement
  
  else if (key === "2") // if key 2 is pressed
  { 
    
    switchCamera(1); // set selected camera to storage

  } // end of else if statement

  else if (key === "3") // if key 3 is pressed
  { 
    
    switchCamera(2); // set selected camera to dormitory

  } // end of else if statement

} // end of keyPressed

function getCameraButton(i) // get camera button function
{ 

  return {
   
    x: width * 0.04,
    y: height * 0.35 + i * height * 0.1,
    w: width * 0.19,
    h: height * 0.075 // returns an object with x, y, width, and height properties for the camera button

  }; // end of return

} // end of getCameraButton

function getReportButton() // get report button function
{

  return { 

    x: width * 0.27,
    y: height * 0.81,
    w: width * 0.71,
    h: height * 0.14 // returns an object with x, y, width, and height properties for the report button

  }; // end of return

} // end of getReportButton

function mousePressed() // mouse pressed function
{

  if (gameState !== "playing") // if game state is not "playing"
  {

    let restartButton = getShiftButton();

    if (mouseX > restartButton.x &&
        mouseX < restartButton.x + restartButton.w &&
        mouseY > restartButton.y &&
        mouseY < restartButton.y + restartButton.h) // if the mouse is within the restart button's boundaries
    {
      
      restartGame(); // restart the game

    } // end of if statement

    return; // terminate this function

  } // end of if statement

  for (let i = 0; i < rooms.length; i++) // loop through rooms array
  {

    let button = getCameraButton(i); // get camera button
    
    if (mouseX > button.x &&
        mouseX < button.x + button.w &&
        mouseY > button.y &&
        mouseY < button.y + button.h) // if the mouse is within the camera button's boundaries
    {
        
    switchCamera(i); // set selected camera to the clicked button's index

    } // end of if statement

  } // end of for loop

  let reportButton = getReportButton(); // get report button

  if (mouseX > reportButton.x &&
      mouseX < reportButton.x + reportButton.w &&
      mouseY > reportButton.y &&
      mouseY < reportButton.y + reportButton.h) // if the mouse is within the report button's boundaries
  {

    reportAnomaly(); // report anomaly 

  } // end of if statement

} // end of mousePressed

function switchCamera(i) // switch camera function
{

  // check if the player is selecting a different camera

  if (selectedCamera !== i) // if the selected camera is not the same as the clicked button's index
  {

    selectedCamera = i; // set selected camera to the clicked button's index
    cameraTime = 0; // reset camera time to 0

  } // end of if statement

} // end of switchCamera

function spawnAnomaly() // spawn anomaly function
{

  anomalyRoom = floor(random(rooms.length)); // select a random room for the anomaly
  anomalyActive = true; // set anomaly active to true
  anomalyTime = 0; // reset anomaly time to 0 
  console.log("Anomaly detected in: " + rooms[anomalyRoom]); // log anomaly detection to console

} // end of spawnAnomaly

function clearAnomaly() // clear anomaly function
{

  anomalyActive = false; // set anomaly active to false
  anomalyRoom = -1; // reset anomaly room to -1 (no anomaly)
  anomalyTime = 0; // reset anomaly time to 0

} // end of clearAnomaly

function reportAnomaly() // report anomaly function
{

  // check if an anomaly is active and if the selected camera matches the anomaly room

  if (anomalyActive === true && selectedCamera === anomalyRoom) // if an anomaly is active and the selected camera matches the anomaly room
  {

    correctReports++; // increment correct reports
    trace -= 12; // decrease trace by 12%
    reportFeedback = "REPORT ACCEPTED"; // give feedback
    clearAnomaly(); // clear the anomaly

    console.log("Correct anomaly report! Total correct reports: " + correctReports); // log correct report to console

  } // end of if statement

  else
  {

    incorrectReports++; // increment incorrect reports
    trace += 20; // increase trace by 20%
    reportFeedback = "REPORT REJECTED"; // give feedback

  } // end of else statement

  trace = constrain(trace, 0, 100); // constrains trace to between 0 and 100

  if (trace >= 100) // if trace is greater than or equal to 100
  {

    gameState = "detected"; // set game state to "detected"

  } // end of if statement

} // end of reportAnomaly

function drawEnding() // draw ending function
{

  background(15); // set background colour
  textAlign(CENTER, CENTER); // set text alignment

  // detection ending

  if (gameState === "detected") // game state is "detected"
  {

    fill(180, 40, 40); // set fill
    textSize(width * 0.035); // set text size

    text("OPERATOR IDENTIFIED",
         width * 0.5, height * 0.1); // draw operator identified text
    
    fill(180); // set fill
    textSize(width * 0.015); // set text size

    text("TRACE: 100% | FEED: OPERATOR",
         width * 0.5, height * 0.17); // draw text

    // display the operator surveillance image

    image(operatorImage, width * 0.32, height * 0.22,
          width * 0.36, height * 0.36);

    // reveal that the operator was also being observed

    fill(240); // set fill

    text("Your activity has been recorded.", 
          width * 0.5, height * 0.63);

    text("Observation is reciprocal.",
          width * 0.5, height * 0.68);

  } // end of if statement

  // successful ending

  else if (gameState === "complete") // otherwise, if game state is "complete"
  {

    fill(240); // set fill
    textSize(width * 0.035); // set text size

    text("SHIFT COMPLETE",
          width * 0.5, height * 0.2); // draw shift complete text

    fill(180); // set fill
    textSize(width * 0.015);

    text("SECURITY SHIFT 04 - TERMINATED",
         width * 0.5, height * 0.3); // draw text

    text("Your duties have been completed.",
         width * 0.5, height * 0.43); // draw text
    
    text("Your session has ended.",
         width * 0.5, height * 0.48); // draw text

    fill(180, 40, 40); // set fill

    text("Observation continues.", 
         width * 0.5, height * 0.58);
         
  } // end of else if statement

  // draw restart button

  let restartButton = getShiftButton();

  fill(130, 40, 40); // set fill

  rect(restartButton.x, restartButton.y,
       restartButton.w, restartButton.h); // draw restart button

  fill(240); // set fill
  textSize(width * 0.015); // set text size

  text("RESTART SHIFT",
       restartButton.x + restartButton.w / 2, 
       restartButton.y + restartButton.h / 2);

} // end of drawEnding

function restartGame() // restart game function
{

  selectedCamera = 0; // set selected camera back to 0
  trace = 0; // set trace back to 0
  cameraTime = 0; // set camera time back to 0
  reportFeedback = "AWAITING REPORT"; // reset feedback report

  clearAnomaly(); // clear anomalies

  correctReports = 0; // clear correct reports
  incorrectReports = 0; // clear incorrect reports
  missedReports = 0; // clear missed reports

  shiftTime = 120; // reset shift time
  gameState = "playing"; // set game state back to "playing"

} // end of restartGame

function getShiftButton() // start and restart button function
{

  return {

    x: width * 0.35,
    y: height * 0.75,
    w: width * 0.30,
    h: height * 0.08 // returns an object with x, y, width, and height properties for the restart button

  }; // end of return

} // end of getShiftButton

function drawCameraFeed() // draw camera feed dunction
{

  // select the normal image by default

  let feedImage = roomImages[selectedCamera];

  // display the anomaly image if an anomaly is present

  if (anomalyActive === true && selectedCamera === anomalyRoom) // if anomaly is active in the selected room
  {

    feedImage = anomalyImages[selectedCamera];

  } // end of if statement
  // draw the selected camera image

  image(feedImage, width * 0.27, height * 0.22,
        width * 0.71, height * 0.55);

} // end of drawCameraFeed

function drawStartScreen() // draw start screen function
{

  background(15);

  // game title

  fill(240); // set fill
  textAlign(CENTER, CENTER); // set text alignment
  textSize(width * 0.045); // set text size

  text("RETURN FEED", width * 0.5, height * 0.2); // draw title

  // security shift number

  fill(180, 40, 40); // set fill
  textSize(width * 0.02); // set text size

  text("SECURITY SHIFT 04", width * 0.5, height * 0.3); // draw security shift number

  // instructions

  fill(180); // set fill
  textSize(width * 0.015); // set text size

  text("Monitor the facility.", width * 0.5, height * 0.43);
  text("Report any anomalies.", width * 0.5, height * 0.48);
  text("Avoid prolonged observation.", width * 0.5, height * 0.53);
  text("Do not allow TRACE to reach 100%.", width * 0.5, height * 0.58);

  // draw start button

  let startButton = getShiftButton();

  fill(130, 40, 40); // set fill

  rect(startButton.x, startButton.y,
       startButton.w, startButton.h); // draw start button

  fill(240); // set fill
  textSize(width * 0.015); // set text size

  text("BEGIN SHIFT", 
       startButton.x + startButton.w / 2,
       startButton.y + startButton.h / 2);
       
} // end of drawStartScreen

function windowResized() // window resize function 
{ 

  resizeCanvas(windowWidth, windowHeight); // resize canvas

} // end of windowResized