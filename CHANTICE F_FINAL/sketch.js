/*Chantice Fields
Final Project


*/


let imgs = [];
let eye = [];
let imgOffset = 0;

let cloud = [];
let whichCloud = 0;

let scene = 0;

let myfont;

let img;
let imgShader;


let xPos = -250;

let cloudsX = [525, 300, 0, 525, -50];
let cloudsY = [300, 150, 40, 35, 95];


let eyeL; let eyeR; 
let eyeOffset = 0;

let pupil; 
let pupilScale = 1;
let pupilX = -5;
let pupilMove = 2;
let pupilSwitch = false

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

let eyeDistance = 0;


async function setup() 
{    
    createCanvas(992, 550);
    rectMode(CENTER);

   
myfont = await loadFont("assets/HENNYPENNY-REGULAR.TTF");
textFont(myfont);
textSize(30);  

// stormy1 = new Cloud(cloudsX[0], cloudsY[0], 500, cloud[0]);
     
       //FIXED IMAGES
    imgs[0] = await loadImage("assets/sky.png");
    imgs[1] = await loadImage("assets/picture frame.png")
    imgs[2] = await loadImage("assets/cat.png");
  
    cloud[1] = await loadImage("assets/clouds1.png");
    cloud[2] = await loadImage("assets/clouds2.png");
     cloud[4] = await loadImage("assets/clouds4.png");

    
  cloud[3] = await loadImage("assets/clouds3.png");
  cloud[0] = await loadImage("assets/clouds0.png");

 

     eye[1] = await loadImage("assets/eyeLeft1.png");
     eye[2]= await loadImage("assets/eyeRight1.png");
     eye[0]= await loadImage("assets/pupil1.png");


}

  
function draw() 
{
background(255);

//fill(78, 159, 191, 165); 
instructionsPage();

// image(imgs[0], 0,0,992, 550);
// image(imgs[1], 0,0,992, 550);
// scene02();





//text("iMaGInE", 485, height/2);
//text("dAre tO DrEAm...", 485, height/2);
//text("oN cLoUd niNe...", 485, height/2);




// image(eye[1], 0, 0, width, height);
// image(eye[2], 0, 0, width, height);
// image(eye[0], mouseX, mouseY, width, height);

if (scene == 0)
{
   image(imgs[0], 0,0,992, 550);
   instructionsPage();
}
else if (scene == 1)
{
    image(imgs[0], 0,0,992, 550);
    image(imgs[1], 0,0,992, 550);

   scene01();
}
else if (scene == 2)
{
   image(imgs[0], 0,0,992, 550);
   image(imgs[1], 0,0,992, 550);

   scene02();


}}

function mousePressed()
{
   scene++;
   if (scene > maxScenes)
   {
      scene = 0;
   }
}


function instructionsPage()
{  
image(imgs[0], 0,0,992, 550);
image(cloud[0], cloudsX[0], cloudsY[0], width , height);
image(cloud[1], cloudsX[1], cloudsY[1], width*1.5, height*1.5);
image(cloud[2], cloudsX[2], cloudsY[2], width*1.1, height*1.1);
image(cloud[3], cloudsX[3], cloudsY[3], width, height);
image(cloud[4], cloudsX[4], cloudsY[4], width, height);
image(imgs[1], 0,0,992, 550);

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
text(title, cloudsX[2]+textWidth(title)/2, cloudsY[2]+textWidth(title)/2);


  textSize(24);
  text(label, x,y);
 stroke(c);
  strokeWeight(4);
  line(x, y + 6, x + w, y + 6);


noStroke();


text("PrEss mOuSe to vIew eAcH sCene", x, y + 50);
//
text("SPACE to view instructions", 535, y + 150);
text("'R' to restart", 535, y + 200);
 
 }

 function scene01()
 {
textSize(20);
image(imgs[0], 0,0,992, 550);
image(cloud[0], cloudsX[0], cloudsY[0], width , height);
image(cloud[1], cloudsX[1], cloudsY[1], width*1.5, height*1.5);
image(cloud[2], cloudsX[2], cloudsY[2], width*1.1, height*1.1);
image(cloud[3], cloudsX[3]+150, cloudsY[3], width, height);
image(cloud[4], cloudsX[4], cloudsY[4], width, height);


image(eye[1], 0, 0, width, height);
image(eye[2], 0, 0, width, height);
image(eye[0], mouseX, mouseY, width, height);
image(imgs[1], 0,0,992, 550);
text("iMaGInE", 485, height/2);

}


  
 function scene02()
  {
   textSize(20);
   fill (230,93,195);

tint(124,67, 138);
image(imgs[0], 0,0,992, 550);

tint(230,93,195);
image(cloud[2], cloudsX[2]+200, cloudsY[2]+100, width*random(0.75), height*random(0.75))

tint(255, 43,19);
image(cloud[0], cloudsX[0], cloudsY[0], width*random(0,.5), height*.5);

tint(36,203,150);
image(cloud[3], cloudsX[3]-70, cloudsY[3]+50, width*.5, height*.5);

tint(215,247,103)
image(cloud[4], cloudsX[4]+200, cloudsY[4]+75, width*0.7, height*0.7);
text("dAre tO DrEAm...",400, 450);



tint(124,67, 138);
image(cloud[1], cloudsX[1], cloudsY[1], width*random(0.5, 1), height*random(0.5, 2));

tint(255);

image(imgs[2], cloudsX[4]+285,cloudsY[4]+175, width*.2, height*.3);
image(eye[1], 0, 0, width, height);
image(eye[2], 0, 0, width, height);
image(eye[0], 0, 0, width, height);
image(imgs[1], 0,0,992, 550);

  }
