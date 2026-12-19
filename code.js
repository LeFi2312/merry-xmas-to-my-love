
 function playMusic(){
     var sound = new Audio("Together Above.mp3");
     var HOT = new Audio("Hot.mp3");
     var PYHOMS = new Audio("Put Your Head On My Shoulder.mp3");
     
     sound.addEventListener("ended", () => {
    HOT.play();
  });

   sound.play();

   HOT.addEventListener("ended", () => {
   PYHOMS.play();
  });
 HOT.addEventListener("ended", () => {
   PYHOMS.play();
  });

};









