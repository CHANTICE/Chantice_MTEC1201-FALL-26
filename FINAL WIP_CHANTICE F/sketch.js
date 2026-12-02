/*Chantice Fields
Final Project
Completed:
Image editing--Some issues with sizing and placement of images.
Was able to fix the issue with the sky background image. 
Other needed to be resized so they would be in the proper position.
I began to add arrays but not quite sure how I will apply them.

Still need to:
-Come up with a proper title
-Add music if there is music or sound that is a similar theme?
-Create classes and scenes.
-Considering changing the first scene to the grids so the user can select the scene they'd like to see next.

*/


let imgs = [];
let eye = [];

let cloud = [];
let whichCloud = 0;

let currentTime = 0;
let timer1 = 3000; 
let timer2 = 5000; 


let angle = 0;
let radius = 100;

let scene = 1;
let scene01Switch;
let scene02Switch;
let scene03Switch;

let myfont;

let img;
let imgShader;

//let xPos = -250;
let clouds1; let clouds4; let clouds5;
let clouds2; let clouds3;

//Global variables for left cloud positions
//let clouds1X = 75; let  clouds4X = 500; let clouds2X = 250;
//let clouds1Y = 280; let clouds4Y = 280; let clouds2Y = 275; 

let clouds1X = -200; let  clouds4X = 0; let clouds2X = -250;
let clouds1Y = 280; let clouds4Y = 280; let clouds2Y = 275; 


//Global variables for right cloud positions
//let clouds3X = 450; let clouds5X = 925;
//let clouds3Y = 30;  let clouds5Y = 450;

let clouds3X = 1000; let clouds5X = 1000;
let clouds3Y = 30;  let clouds5Y = 450;

let eyeL; let eyeR; 
let eyeOffset = 0;

let pupil; 
let pupilScale = 1;
let pupilX = -5;
let pupilMove = 2;
let pupilSwitch = false

let table;
let tableY = 500

//Cat Details
let cat;
let catOffset = 0
let catX = 0;
let catY = 0;
let catMove = 2;
let catSize;
let catScale = 0.05;
let catMax = catScale <= 1;
let catGrowth = 0.01;
let catSwitch = false


//Global variables for ellipse size and position
let elllipseSize;
let ellipseWidth = 200; let ellipseHeight = 35;
let ellipseX = 400; let ellipseY = 600;

let textX = 485;
let textMove = 1;

async function setup() 
{    
    createCanvas(992, 550);
    rectMode(CENTER);
   // imageMode (CENTER);

   
    myfont = await loadFont("assets/HENNYPENNY-REGULAR.TTF");
    textFont(myfont);
    textSize(30);
     
       //FIXED IMAGES
    imgs[0] = await loadImage("assets/sky.png");
    imgs[1] = await loadImage("assets/picture frame.png")
  
    //table = await loadImage("assets/table.png");

     cloud[1] = await loadImage("assets/clouds1.png");
    cloud[2] = await loadImage("assets/clouds2.png");
     cloud[4] = await loadImage("assets/clouds4.png");
   
    
  cloud[3] = await loadImage("assets/clouds3.png");
  cloud[0] = await loadImage("assets/clouds5.png");

  

     eye[1] = await loadImage("assets/eyeLeft1.png");
     eye[2]= await loadImage("assets/eyeRight1.png");
     eye[0]= await loadImage("assets/pupil1.png");


}

  
function draw() 
{
background(255);

fill(78, 159, 191, 165); 


image(imgs[0], 0,0,992, 550);

text("oN cLoUd niNe...", 485, height/2);

image(cloud[0], 100, 100, width , height);
image(cloud[1], 10,10, width, height);
image(cloud[2], 10,10, width, height);
image(cloud[3], 10,10, width, height);
image(cloud[4], 10,10, width, height);
image(eye[1], 0, 0, width, height);
image(eye[2], 0, 0, width, height);
image(eye[0], 0, 0, width, height);

image(imgs[1], 0,0,992, 550);
}




  
