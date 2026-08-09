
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
    let songId = songs[randomIndex].song_id;
    fetch(`https://taylor-swift-api.sarbo.workers.dev/songs/${songId}`)
        .then(response => response.json())
        .then(data => {
            song.textContent = data.song_title;
            
            return fetch(`https://taylor-swift-api.sarbo.workers.dev/albums`)
                .then(response => response.json())
                .then(albums => {
                    const albumName = albums.find(
                        albumName => albumName.album_id === data.album_id
                    ); 
                    album.textContent = albumName.title;
                    console.log(albumName.title);
                });
        });
})


  
