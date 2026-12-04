let cat1;
let cathappy;
let catmad;
let sound = 1;
let start;


async function setup() {
  createCanvas(600, 600);
  cathappy = await loadSound('/purrhappy.mp3');
  catmad = await loadSound('/purrmad.mp3');
  rectMode(CENTER);
  cat1 = new Cat();
  noStroke();
}

function draw() {
  cat1.display();
  cat1.update();
  cursor
  if(sound == 0){
    if(frameCount - start == 144){
      sound = 1;
    }
  }
  print(sound);
  // fill("#e63946");
  // circle(mouseX, mouseY, 30);

  
}
function mouseDragged() {

  if (mouseX <= 400 && mouseX >= 200 && mouseY <= 605 && mouseY >= 155){
    cat1.happy += 1
  }

  if (mouseX <= 400 && mouseX >= 200 && mouseY <= 210 && mouseY >= 150){
    cat1.happy += 5
  } 
  else if (mouseX <= 380 && mouseX >= 220 && mouseY <= 600 && mouseY >= 540){
    cat1.happy -= 5 
  }
  else if (mouseX <= 325 && mouseX >= 275 && mouseY <= 285 && mouseY >= 235){
    cat1.happy -= 5
  }
  if(cat1.happy > 300 && sound){          
    cathappy.play(0, 1, 1, 0, 1.5);
    sound = 0;
    start = frameCount;

  } else if(cat1.happy <= -300 && sound){
    catmad.play();
    sound = 0;
    start = frameCount;
  }
}


class Cat{
  constructor(){
    this.happy = 0;
    this.purrs = false;
    this.claws = false;
  }
  display(){
    // print(this.happy);
    if(this.happy <= -300){
      background("red");
//-------------------------------------------------------Cat Angry-------
      //head
      fill("#432818");
      circle(width/2, height/3 + 40, 150);
    
      //body
      fill("#432818");
      rect(width/2, height/2 + 150, 160, 300, 20);
    
      //ears
      //L
      fill("#000");
      triangle(205, 155, 232, 210, 255, 180);
      //R
      fill("#000");
      triangle(370, 215, 400, 160, 343, 180);
      //inside ear
      //L
      fill("#ffc2d1");
      triangle(215, 165, 235, 210, 229, 180);
      //R
      fill("#ffc2d1");
      triangle(367, 215, 390, 170, 378, 180);
  
      //nose patch
      fill("#fefae0");
      circle(width/2, height/2 - 40, 30);
      //nose
      fill("#000");
      rect(width/2, height/2 - 40, 20, 15);
      //line
      fill("#000");
      rect(width/2, height/2 - 30, 3, 10);
    
      //arms
      //L
      fill("#bc6c25");
      rect(width/2 - 35, height/2 + 180, 50, 220, 20);
      //R
      fill("#bc6c25");
      rect(width/2 + 35, height/2 + 180, 50, 220, 20);
    
      //paws
      //L
      fill("#fefae0");
      square(width/2 - 35, height/2 + 265, 50, 20);
      //R 
      fill("#fefae0");
      square(width/2 + 35, height/2 + 265, 50, 20);
    
      //paw lines
      //LL
      fill("#000");
      rect(width/2 - 45, height/2 + 275, 3, 30);
      //LR
      fill("#000");
      rect(width/2 - 25, height/2 + 275, 3, 30);
      //RL
      fill("#000");
      rect(width/2 + 26, height/2 + 275, 3, 30);
      //RR
      fill("#000");
      rect(width/2 + 45, height/2 + 275, 3, 30);
  
      //Claws -----------------------------------!!! Angry Cat Claws
      //L (1)
      push();
      stroke(1);
      translate(width/2 - 275, height/2 + 80);
      fill("#800f2f");
      triangle(230, 180, 230, 210, 245, 190);
      pop();
      //L (2)
      push();
      stroke(1);
      translate(width/2 - 255, height/2 + 80);
      fill("#800f2f");
      triangle(230, 180, 230, 210, 245, 190);
      pop();
      //R (1)
      push();
      stroke(1);
      translate(width/2 - 205, height/2 + 80);
      fill("#800f2f");
      triangle(230, 180, 230, 210, 245, 190);
      pop();
      //R (2)
      push();
      stroke(1);
      translate(width/2 - 185, height/2 + 80);
      fill("#800f2f");
      triangle(230, 180, 230, 210, 245, 190);
      pop();

      // Exclamations 
      // L
      push();
      translate(width/2 - 100, height/2 - 620);
      rotate(QUARTER_PI);
      fill("000");
      rect(width/2, height/2, 120, 15);
      pop();
      // M 
      push();
      translate(width/2 + 300, height/2 - 510);
      rotate(QUARTER_PI * 2);
      fill("000");
      rect(width/2, height/2, 110, 15);
      pop();
      // R
      push();
      translate(400, 110);
      rotate(40);
      fill("000");
      rect(0, 0, 110, 15);
      pop();
  
      //Spiked tail
      fill("#432818");
      rect(width/3 - 50, height/2, 40, 100, 20); // Top
      fill("#432818");
      rect(width/2 - 130, height/2 + 50, 80, 40); // Vertical Middle
      fill("#432818");
      rect(width/2 - 110, height/2 + 150, 40, 160); // Middle
      fill("#432818");
      rect(width/2 - 100, height/2 + 250, 60, 40); // Vertical Bottom
    
      //eyes
      //L
      fill("#ffba08");
      circle(width/2 - 30, height/3 + 35, 40);
      //R
      fill("#ffba08");
      circle(width/2 + 30, height/3 + 35, 40);
      //pupils ------------------------------
      //L
      fill("#000");
      ellipse(width/2 - 30, height/3 + 35, 7, 40);
      //R
      fill("#000");
      ellipse(width/2 + 30, height/3 + 35, 7, 40); // !!! Angry Eye Slit
    
      //Head Stripes
      //M
      fill("#bc6c25");
      rect(width/2, height/3 - 15, 15, 40, 20);
      //L
      fill("#bc6c25");
      rect(width/2 - 20, height/3 - 16, 10, 30, 20);
      //R
      fill("#bc6c25");
      rect(width/2 + 20, height/3 - 16, 10, 30, 20);

      //whiskers
      // L(T)
      push();
      fill("#fefae0");
      rect(width/2 - 50, height/2 - 40, 35, 1);
      // L(M)
      fill("#fefae0");
      rect(width/2 - 47, height/2 - 30, 30, 1);
      // R(M)
      fill("#fefae0");
      rect(width/2 + 47, height/2 - 30, 30, 1);
      // R(T)
      fill("#fefae0");
      rect(width/2 + 50, height/2 - 40, 35, 1);
      pop();
  
      //Teeth
      //L
      push();
      translate(width/2 - 415, height/2 - 205)
      fill("white");
      triangle(390, 200, 400, 180, 390, 180);
      pop();
      //R
      push();
      translate(width/2 - 375, height/2 - 205)
      fill("white");
      triangle(400, 200, 400, 180, 390, 180);
      pop();
    }
    else if(this.happy > -300 && this.happy < 299){
      background("#efcfe3");
//-----------------------------------------------------Cat Neutral---- 
      //Text
      fill(0);
      textSize(32);
      textAlign(CENTER, CENTER);
      text("Pet Cat :) mousedrag to pet)", 250, 100);
      
      //head
      fill("#432818");
      circle(width/2, height/3 + 40, 150);
    
      //body
      fill("#432818");
      rect(width/2, height/2 + 150, 160, 300, 20);
    
      //ears
      //L
      fill("#000");
      triangle(210, 175, 232, 210, 255, 180);
      //R
      fill("#000");
      triangle(370, 220, 400, 200, 343, 180);
    
      //nose patch
      fill("#fefae0");
      circle(width/2, height/2 - 40, 30);
      //nose
      fill("#000");
      rect(width/2, height/2 - 40, 20, 15);
      //line
      fill("#000");
      rect(width/2, height/2 - 30, 3, 10);
    
      //arms
      //L
      fill("#bc6c25");
      rect(width/2 - 35, height/2 + 180, 50, 220, 20);
      //R
      fill("#bc6c25");
      rect(width/2 + 35, height/2 + 180, 50, 220, 20);
    
      //paws
      //L
      fill("#fefae0");
      square(width/2 - 35, height/2 + 265, 50, 20);
      //R 
      fill("#fefae0");
      square(width/2 + 35, height/2 + 265, 50, 20);
    
      //paw lines
      //LL
      fill("#000");
      rect(width/2 - 45, height/2 + 275, 3, 30);
      //LR
      fill("#000");
      rect(width/2 - 26, height/2 + 275, 3, 30);
      //RL
      fill("#000");
      rect(width/2 + 26, height/2 + 275, 3, 30);
      //RR
      fill("#000");
      rect(width/2 + 45, height/2 + 275, 3, 30);
    
      //eyes
      //L
      fill("#ffba08");
      circle(width/2 - 30, height/3 + 35, 30);
      //R
      fill("#ffba08");
      circle(width/2 + 30, height/3 + 35, 30);
      //pupils -------------------------------
      //L
      fill("#000");
      circle(width/2 - 30, height/3 + 35, 18);
      //R
      fill("#000");
      circle(width/2 + 30, height/3 + 35, 18);
    
      //Head Stripes
      //M
      fill("#bc6c25");
      rect(width/2, height/3 - 15, 15, 40, 20);
      //L
      fill("#bc6c25");
      rect(width/2 - 20, height/3 - 16, 10, 30, 20);
      //R
      fill("#bc6c25");
      rect(width/2 + 20, height/3 - 16, 10, 30, 20);
    
      //blush
      //L
      fill("#ea9ab2");
      ellipse(width/2 - 40, height/2 - 40, 25, 15);
      //R
      fill("#ea9ab2");
      ellipse(width/2 + 40, height/2 - 40, 25, 15);
    
      //whiskers
      // L(T)
      fill("#fefae0");
      rect(width/2 - 50, height/2 - 40, 35, 1);
      // L(M)
      fill("#fefae0");
      rect(width/2 - 47, height/2 - 30, 30, 1);
      // R(M)
      fill("#fefae0");
      rect(width/2 + 47, height/2 - 30, 30, 1);
      // R(T)
      fill("#fefae0");
      rect(width/2 + 50, height/2 - 40, 35, 1);
    }
    else{
      background("#f9dc5c");
//-------------------------------------------------------Cat Happy----   
      //head
      fill("#432818");
      circle(width/2, height/3 + 40, 150);
    
      //body
      fill("#432818");
      rect(width/2, height/2 + 150, 160, 300, 20);
    
      //ears
      //L
      fill("#000");
      triangle(205, 190, 230, 220, 255, 180);
      //R
      fill("#000");
      triangle(370, 220, 400, 200, 343, 180);
    
      //nose patch
      fill("#fefae0");
      circle(width/2, height/2 - 40, 30);
      //nose
      fill("#000");
      rect(width/2, height/2 - 40, 20, 15);
      //line
      fill("#000");
      rect(width/2, height/2 - 30, 3, 10);
    
      //arms
      //L
      fill("#bc6c25");
      rect(width/2 - 35, height/2 + 180, 50, 220, 20);
      //R
      fill("#bc6c25");
      rect(width/2 + 35, height/2 + 180, 50, 220, 20);
    
      //paws
      //L
      fill("#fefae0");
      square(width/2 - 35, height/2 + 265, 50, 20);
      //R 
      fill("#fefae0");
      square(width/2 + 35, height/2 + 265, 50, 20);
    
      //paw lines
      //LL
      fill("#000");
      rect(width/2 - 45, height/2 + 275, 3, 30);
      //LR
      fill("#000");
      rect(width/2 - 26, height/2 + 275, 3, 30);
      //RL
      fill("#000");
      rect(width/2 + 26, height/2 + 275, 3, 30);
      //RR
      fill("#000");
      rect(width/2 + 45, height/2 + 275, 3, 30);
    
      //eyes
      //L
      fill("#ffba08");
      circle(width/2 - 30, height/3 + 35, 30);
      //R
      fill("#ffba08");
      circle(width/2 + 30, height/3 + 35, 30);
      //pupils -------------------------------
      //L
      fill("#000");
      circle(width/2 - 30, height/3 + 35, 25);
      //R
      fill("#000");
      circle(width/2 + 30, height/3 + 35, 25); // !!! happy eye dilation
    
      //Head Stripes
      //M
      fill("#bc6c25");
      rect(width/2, height/3 - 15, 15, 40, 20);
      //L
      fill("#bc6c25");
      rect(width/2 - 20, height/3 - 16, 10, 30, 20);
      //R
      fill("#bc6c25");
      rect(width/2 + 20, height/3 - 16, 10, 30, 20);
    
      //blush
      //L
      fill("#ea9ab2");
      ellipse(width/2 - 40, height/2 - 40, 30, 25);
      //R
      fill("#ea9ab2");
      ellipse(width/2 + 40, height/2 - 40, 30, 25);
    
      //whiskers
      // L(T)
      fill("#fefae0");
      rect(width/2 - 50, height/2 - 40, 35, 1);
      // L(M)
      fill("#fefae0");
      rect(width/2 - 47, height/2 - 30, 30, 1);
      // R(M)
      fill("#fefae0");
      rect(width/2 + 47, height/2 - 30, 30, 1);
      // R(T)
      fill("#fefae0");
      rect(width/2 + 50, height/2 - 40, 35, 1);

      //Tail
      fill("#432818");
      rect(width/2 - 110, height/2 + 280, 100, 40, 20);

      //Heart
      //LC
      fill("red");
      circle(width/2 - 20, height/2 - 200, 50);
      //RC
      fill("red");
      circle(width/2 + 25, height/2 - 200, 50);
      //BT
      fill("red");
      triangle(305, 150, 340, 120, 265, 120);
      //MC
      fill("red");
      circle(width/2, height/2 - 190, 30); 
}
    noStroke();
    
  }
    update(){
    if(this.happy > -1000){
      this.happy -= 0.1;
      }
    }
  }