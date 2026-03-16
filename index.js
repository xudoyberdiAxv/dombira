document.addEventListener("keydown",keyPressed);

function keyPressed(event){
   console.log(event.key);
   let pressedKey = event.key;
   pressedKey = pressedKey.toLowerCase();
   switch(pressedKey){
       case "w":
          kuyla('tom-1');
          animatsiya("w");
          break;
       case "a":
          kuyla("tom-2");
          animatsiya("a");
          break;
       case "s":
          kuyla('tom-3');
          animatsiya("s");
          break;
       case "d":
          kuyla('tom-4');
          animatsiya("d");
          break;
       case "j":
          kuyla("kick-bass");
          animatsiya("j");
          break;
       case "k":
          kuyla('crash');
          animatsiya("k");
          break;
       case "l":
          kuyla('snare');
          animatsiya("l");
          break;
   }
}

function kuyla(soundFile){
   let sound = new Audio(`sounds/${soundFile}.mp3`);
   sound.play();
}

function animatsiya(character){
   document.querySelector(`.${character}`).classList.add("pressed");
   setInterval(removePressed,200);
   function removePressed(){
       document.querySelector(`.${character}`).classList.remove('pressed');
   }
}