var Idleimageno=1;
var Idlekno1 = 0;

function Idle(){
    Idlekno1 = setInterval(()=>{
   Idleimageno = Idleimageno+1;


  if(Idleimageno==16 ){
     zattak();
     clearInterval(Idlekno1);
     Idleimageno=1;
     Idlekno1 = 0;
  }

   document.getElementById("zombi").src="Idle"+ Idleimageno +".png"
   },60);
}


var kattackimageno=0;
var kattackno1=0;
var kattackcount=100;
var attacksound= new Audio("attack.mp3");

function attack(){
   kattackno1=setInterval(()=>{
   kattackimageno=kattackimageno+1;

   if(kattackimageno==10){
      kattackimageno=1;
      attacksound.play();
       kIdle();
      clearInterval(kattackno1);
         kattackcount=kattackcount-10;
        document.getElementById("timeno2").innerHTML="ZOMBI HEALTH:"+kattackcount;
      

        if(kattackcount==0){
            clearInterval(kattackno1);
            clearInterval(Idlekno1);
             zdead();
           clearInterval( zombiattacno);

             
        }


   }

   document.getElementById("kidle").src="Attack__00"+kattackimageno+".png"
   },80);

}


var zdeadimageno=1;
var zdeadno=0;

function zdead(){
    zdeadno=setInterval(()=>{
    zdeadimageno=zdeadimageno+1;
    if(zdeadimageno==13){
       runsound3.pause();
       Climb();
       clearInterval(kattackno1);
       clearInterval(kattackcount);
     document.getElementById("Fend").style.visibility = "visible";
    }
   document.getElementById("zombi").src="Dead"+zdeadimageno+".png"

    },80);
}


var runimageno=0;
var runno=0
var runmarginleft=100;
var runsound= new Audio("run.mp3");

function krun(){
   runno=setInterval(()=>{
   runimageno=runimageno+1;

   if(runimageno==10){
   runimageno=0;

   }

 document.getElementById("kidle").src="Run__00"+runimageno+".png"

  runmarginleft=runmarginleft + 10;

 document.getElementById("kidle").style.marginLeft=runmarginleft+"px";

 if(runmarginleft==500){
      clearInterval(runno);
       runsound.pause();
      kIdle();

 }

   },80);

}

function play(event){

   if(event.which=="68" & runno==0 ){
     Idle();
     krun();
     runsound.play();
     wIdle();
     clearInterval(aIdlekno1);
     clearInterval(Idlekno1);

   
   }
   if(event.which=="82" & runmarginleft==500){
      clearInterval(kIdlekno1);
     attack();
     attacksound.play();
     runsound.pause();

   }
  

}


var kIdlekno1=0;
var kIdleimageno=0;
var kidlemarginleft=100;

function kIdle(){
    kIdlekno1 = setInterval(()=>{
   kIdleimageno = kIdleimageno+1;

  if(kIdleimageno==10){ 
   kIdleimageno=1;
  }

   document.getElementById("kidle").src="Idle__00"+kIdleimageno+".png"

   },80);
}

var kIdleimagenodead=0;
var kIdlekno1dead=0;
var deadsound= new Audio("dead.mp3");

function kIdledead(){
    kIdlekno1dead = setInterval(()=>{
   kIdleimagenodead = kIdleimagenodead+1;

  if(kIdleimagenodead==9){
    clearInterval(timeno);
    clearInterval(Idlekno1);
   clearInterval(kIdlekno1dead);
   clearInterval(zombiattacno);
   document.getElementById("end").style.visibility = "visible";
  }

   document.getElementById("kidle").src="Dead__00"+kIdleimagenodead+".png"

   },80);
}
 

var zombiattacimg=1;
var zombiattacno=0;
var timeno=200;
function zattak(){
    zombiattacno= setInterval(()=>{
   zombiattacimg = zombiattacimg+1;

  if(zombiattacimg==8){
     Idle();
     clearInterval(zombiattacno);
       zombiattacimg=1;
        timeno=timeno-10;
        document.getElementById("timeno").innerHTML="KNIGHT HEALTH:"+timeno;

     if(timeno==0){
       clearInterval(kIdlekno1);
      clearInterval(timeno);
       kIdledead();
      deadsound.play();
      clearInterval(zombiattacno);
     }

     
  }

   document.getElementById("zombi").src="Attack"+zombiattacimg+".png"

   },80);
}

function re() {
   window.location.reload();
}


var wIdleimageno=1;
var wIdlekno1 = 0;
var wrunmarginleft=1050;


function wIdle(){
    wIdlekno1 = setInterval(()=>{
   wIdleimageno = wIdleimageno+1;

  if(wIdleimageno==11){
   wIdleimageno=1;
  }

   document.getElementById("zombi").src="Walk"+ wIdleimageno +".png"
   
   wrunmarginleft=wrunmarginleft - 10;

 document.getElementById("zombi").style.marginLeft=wrunmarginleft+"px";

 if(runmarginleft==450){
      clearInterval(wIdlekno1);
       runsound.pause();
       Idle();
      
 }

   },60);
}

var aIdleimageno=0;
var aIdlekno1=0;
var runsound3=new Audio("Top 10 Viral.mp3");
function open(){
    aIdlekno1 = setInterval(()=>{
  aIdleimageno = aIdleimageno+1;
  runsound3.play();

  if(aIdleimageno==10){
   aIdleimageno=1;
  

  }

   document.getElementById("kidle").src="Idle__00"+ aIdleimageno +".png"
   },100);


}

var cIdleimageno=0;
var cIdlekno1=0;

function Climb(){
    cIdlekno1 = setInterval(()=>{
   cIdleimageno = cIdleimageno+1;

  if(cIdleimageno==10){
   cIdleimageno=1;
  }

   document.getElementById("Climb").src="Climb_00"+ cIdleimageno +".png"
   },70);
}





