
const song = document.querySelector("#song");
const album = document.querySelector("#album");
const button = document.querySelector("#new-song");

let songs = [];

fetch(`https://taylor-swift-api.sarbo.workers.dev/songs`)
    .then(response => response.json())
    .then(data => {
        songs = data;
    });

    
button.addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * songs.length);
    const songId = songs[randomIndex].song_id;
    const albumId = songs[randomIndex].album_id;
    song.textContent = songs[randomIndex].title;

    fetch(`https://taylor-swift-api.sarbo.workers.dev/albums`)
        .then(response => response.json())
        .then(albums => {
            const albumName = albums.find(
            albumName => albumName.album_id === albumId
            ); 
            album.textContent = albumName.title;
        });
});