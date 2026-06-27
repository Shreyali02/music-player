let song=document.getElementById("song");

let play=document.getElementById("play");

let icon=play.querySelector("i");

play.onclick=function(){

if(song.paused){

song.play();

icon.classList.remove("fa-play");

icon.classList.add("fa-pause");

}

else{

song.pause();

icon.classList.remove("fa-pause");

icon.classList.add("fa-play");

}

}

let volume=document.getElementById("volume");

volume.oninput=function(){

song.volume=this.value;

}