// TEXT JUDUL//
const text = "Halo, Saya Billy Christopher👋";
let i=0;
function ketik(){
 if(i < text.length){
   document.querySelector(".typing").innerHTML += text.charAt(i);
   i++;
   setTimeout(ketik,80);
 }
}
document.querySelector(".typing").innerHTML="";
ketik(); 

// AUDIO PLAY//

const tombol = document.getElementById("Tombol-music");
const musik = document.getElementById("Music");

tombol.onclick = function(){
    if(musik.paused){
        musik.play();
        tombol.innerHTML = "⏸ Pause Music";
    }else{
        musik.pause();
        tombol.innerHTML = "▶ Play Music";
    }
}

const playBtn = document.getElementById("Tombol-music");
const music = document.getElementById("Music");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const time = document.getElementById("time");


// PLAY / PAUSE
playBtn.onclick = function(){
    if(music.paused){
        music.play();
        playBtn.innerHTML = "⏸ Pause";
    }else{
        music.pause();
        playBtn.innerHTML = "▶ Play";
    }
}


// UPDATE PROGRESS BAR SAAT LAGU BERJALAN
music.ontimeupdate = function(){
    progress.max = music.duration;
    progress.value = music.currentTime;

    // tampilkan waktu
    let menit = Math.floor(music.currentTime / 60);
    let detik = Math.floor(music.currentTime % 60);
    if(detik < 10) detik = "0"+detik;
    time.innerHTML = menit + ":" + detik;
}


// GESER PROGRESS
progress.oninput = function(){
    music.currentTime = progress.value;
}


// KONTROL VOLUME
volume.oninput = function(){
    music.volume = volume.value;
}
