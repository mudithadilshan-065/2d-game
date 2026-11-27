
var Idleimageno=0;
var Idlekno1=0;
var runsound3=new Audio("MONTAGEM.mp3");

function open(){
    Idlekno1 = setInterval(()=>{
   Idleimageno = Idleimageno+1;
   runsound3.play();

  if(Idleimageno==10){
   Idleimageno=1;
  }

   document.getElementById("i2").src="Idle__00"+ Idleimageno +".png"
   },100);



  var zIdleimageno=0;
  var zIdlekno1=0;



    zIdlekno1 = setInterval(()=>{
   zIdleimageno = zIdleimageno+1;

  if(zIdleimageno==16){
   zIdleimageno=1;
  }

   document.getElementById("zi2").src="Idle"+ zIdleimageno +".png"
   },100);

}

