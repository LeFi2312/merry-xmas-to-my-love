const btn = document.getElementById("MUSIC");

btn.addEventListener("click", async () => {
  //btn.disabled = true;
  try {
    await playMusic();
  } finally {
    btn.disabled = false;
  }
});



async function playMusic(){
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

 await new Promise((resolve) => setTimeout(resolve, 2000));
}









