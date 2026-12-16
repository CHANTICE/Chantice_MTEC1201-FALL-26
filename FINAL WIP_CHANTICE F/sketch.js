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
let imgOffset = 0;

let cloud = [];
let whichCloud = 0;


let scene = 1;

let myfont;

let img;
let imgShader;


let xPos = -250;

let cloudsX = [300,0, 556, 0, 556 ];
let cloudsY = [150, 40, 30, 280, 450];




let clouds1X = 300; let  clouds4X = 0; let clouds2X = 0;
let clouds1Y = 150; let clouds4Y = 280; let clouds2Y = 40; 


let clouds3X = 556; let clouds5X = 556;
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




async function setup() 
{    
    createCanvas(992, 550);
    rectMode(CENTER);

   
myfont = await loadFont("assets/HENNYPENNY-REGULAR.TTF");
textFont(myfont);
textSize(30);  

 stormy1 = new Cloud(cloudsX[0], cloudsY[0], 500, cloud[0]);
     
       //FIXED IMAGES
    imgs[0] = await loadImage("assets/sky.png");
    imgs[1] = await loadImage("assets/picture frame.png")
    imgs[2] = await loadImage("assets/cat.png");
  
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
//imageMode(CENTER);

//fill(78, 159, 191, 165); 


image(imgs[0], 0,0,992, 550);
instructionsPage();



//text("iMaGInE", 485, height/2);
//text("dAre tO DrEAm...", 485, height/2);
//text("oN cLoUd niNe...", 485, height/2);




// image(eye[1], 0, 0, width, height);
// image(eye[2], 0, 0, width, height);
// image(eye[0], mouseX, mouseY, width, height);

image(imgs[1], 0,0,992, 550);

if (scene == 0)
{
   image(imgs[0], 0,0,992, 550);
   instructionsPage();
}
else if (scene == 1)
{
   background(255);
   scene01();
}
else if (scene == 2)
{
   image(imgs[0], 0,0,992, 550);
   stormy1.display();

   stormy1.moveMouse();

}
else if (scene == 3)
{
   background(255);
   text("Scene 3", 50, 50);
}


if(scene == 1)
{
   //increase distance between "eyes"

   eyeDistance += 1;
   if (eyeDistance > 0)
   {
      eyeDistance = 0;
   }
   print(eyeDistance);

}

}

function mousePressed()
{
   scene++;
   if (scene >maxSceneNumber)
   {
      scene = 0;
   }
}

function instructionsPage()

{  
image(imgs[0], 0,0,992, 550);
image(imgs[1], 0,0,992, 550);
image(cloud[0], clouds5X, clouds5Y, width , height);
image(cloud[1], clouds1X, clouds1Y, width*1.5, height*1.5);
image(cloud[2], clouds2X, clouds2Y, width*1.1, height*1.1);
image(cloud[3], clouds3X, clouds3Y, width, height);
image(cloud[4], clouds4X, clouds4Y, width, height);

let label ="InStRuCTiOnS";
let title = "oN cLoUd niNe...";
let x = width/2 - textWidth(label)/2;
let y = height/2 -50;
let w = textWidth(label);
let tx = width/2;
let ty = 100;
let c = get(tx, ty);

textSize(30);
fill(c);
text(title, clouds2X+textWidth(title)/2, clouds2Y+textWidth(title)/2);


  textSize(24);
  text(label, x,y);
 stroke(c);
  strokeWeight(4);
  line(x, y + 6, x + w, y + 6);

//fill (c);
noStroke();
//strokeWeight(0);

text("Press:", x, y + 50);
text("'1' for Scene 1", 485, y + 50);
text("'2' for Scene 2", 485, y + 100);
text("'3' for Scene 3", 485, y + 150);
text("SPACE to view instructions", 485, y + 200);
text("'R' to restart", 485, y + 250);
 
 }

 function scene01()
 {
   image(imgs[0], 0,0,992, 550);
image(cloud[0], 100, 100, width , height);
image(cloud[1], 10,10, width, height);
image(cloud[2], 10,10, width, height);
image(cloud[3], 10,10, width, height);
image(cloud[4], 10,10, width, height);
image(eye[1], 0, 0, width, height);
image(eye[2], 0, 0, width, height);
image(eye[0], mouseX, mouseY, width, height);
 }

  
 function scene01()
  {
    image(cloud[0], clouds5X, clouds5Y, width , height);


tint(255,0,0, 100);
image(cloud[1], clouds1X, clouds1Y, width*random(0.5, 1.5), height*1.5);
image(cloud[2], clouds2X, clouds2Y, width*1.1, height*1.1);

tint(255)
image(cloud[3], xPos, clouds3Y, width, height);

image(cloud[4], clouds4X, clouds4Y, width*random, height);
  }

  class Cloud 
{
  constructor(x, y, size, image) 
  {
    this.x = x;
    this.y = y;
    this.size = size;
    this.image = image;
  }

  display() 
  {
    image(this.image, this.x, this.y, this.size, this.size);
  }

  moveMouse()
  {
   this.x = mouseX;
   this.y = mouseY;
  }
}
  
