console.log("Spotify Clone Script Loaded");

let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
//audioElement.play();
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let songItem = Array.from(document.getElementsByClassName('songItem'));
let masterSongChange = document.getElementById('masterSongChange');

let songs = [
    {songName: "Let me Love You",filePath:"songs/1.mp3",coverPath:"covers/1.jpg"},
    {songName: "Dil Diyan Gallan",filePath:"songs/2.mp3",coverPath:"covers/2.jpg"},
    {songName: "Shape of You",filePath:"songs/3.mp3",coverPath:"covers/3.jpg"}, 
    {songName: "See You Again",filePath:"songs/4.mp3",coverPath:"covers/4.jpg"},
    {songName: "Lut Gaye",filePath:"songs/5.mp3",coverPath:"covers/5.jpg"},
    {songName: "Leja Re",filePath:"songs/6.mp3",coverPath:"covers/6.jpg"},
    {songName: "Pasoori",filePath:"songs/7.mp3",coverPath:"covers/7.jpg"},
    {songName: "Raatan Lambiyan",filePath:"songs/8.mp3",coverPath:"covers/8.jpg"},
    {songName: "Excuses",filePath:"songs/9.mp3",coverPath:"covers/9.jpg"},
    {songName: "Brown Munde",filePath:"songs/10.mp3",coverPath:"covers/10.jpg"},
];

songItem.forEach((element, i) => {
 //   console.log(element);
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;

});


// Handle play/pause click
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play();
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
        gif.style.opacity = 1;

    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause');
        masterPlay.classList.add('fa-play');
         gif.style.opacity = 0;
    }
});

audioElement.addEventListener('timeupdate',()=>{
    console.log('timeupdate');
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    myProgressBar.value = progress;
});

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
});

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songPlayItem')).forEach((element)=>{
        element.classList.remove('fa-pause');
        element.classList.add('fa-play');
    })
};


Array.from(document.getElementsByClassName('songPlayItem')).forEach((element)=>{
    element.addEventListener('click',(e)=>{
        makeAllPlays();
          element.classList.remove('fa-play');
          element.classList.add('fa-pause');
        songIndex = parseInt(e.target.id);
        audioElement.src = `songs/${songIndex+1}.mp3`;
        audioElement.play();
         gif.style.opacity = 1;

        masterSongChange.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        myProgressBar.value = 0;
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
})
});


document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=9){
        songIndex = 0;
    }
    else{
        songIndex += 1;
    }
    audioElement.src = `songs/${songIndex+1}.mp3`;
    audioElement.play();
     gif.style.opacity = 1;

    masterSongChange.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;   
    myProgressBar.value = 0;
    masterPlay.classList.remove('fa-play');
    masterPlay.classList.add('fa-pause');
});

document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex<=0){
        songIndex = 0;

    }
    else{
        songIndex -= 1;
    }
    audioElement.src = `songs/${songIndex+1}.mp3`;
    audioElement.play();
     gif.style.opacity = 1;
    masterSongChange.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;       
    myProgressBar.value = 0;
    masterPlay.classList.remove('fa-play');
    masterPlay.classList.add('fa-pause');
});