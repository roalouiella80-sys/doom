
const petals = document.querySelectorAll(".petal");

const letterPopup = document.querySelector("#letterPopup");
const popupTitle = document.querySelector("#popupTitle");
const popupMessage = document.querySelector("#popupMessage");

const closeLetter = document.querySelector("#closeLetter");
const popupOverlay = document.querySelector("#popupOverlay");

// CONTENT FOR EACH PETAL
const petalContent = {

    "petal-1": {
        title: "A Little Letter",
        message: `
            <p>My dearest,</p>

            <p>
                Merry Christmas, my love! I made this little
                garden with you in mind. Each flower holds a
                little memory and a reason to appreciate you.

                I wish you a wonderful Christmas and happy
                new year. I love you so much and I can't wait
                to spend more Christmases with you.

                I hope this little garden brings a smile to
                your face and reminds you of how much you
                mean to me.

                You deserve all the good things in the world,
                and I am grateful to have you in my life.
                I love you more than words can express.
            </p>

            <p>Your one and only, ♡</p>
        `
    },

    "petal-2": {
        title: "Some of my Favorite Memories",
        message: `
            
            <div class="memory-gallery">

                <div class="memory-item">
                    <img src="FP1.jpg" alt="Our special memory">
                    <p>♡</p>
                </div>
                <div class="memory-item">
                    <img src="FP2.jpg" alt="Our special memory">
                    <p>♡</p>
                </div>
                <div class="memory-item">
                    <img src="FP3.jpg" alt="Our special memory">
                    <p>♡</p>
                </div>
                <div class="memory-item">
                    <img src="FP4.jpg" alt="Our special memory">
                    <p>♡</p>
                </div>


            </div>
        `
    },

    "petal-3": {
    title: "Things that made me love you more",
    message: `
        <p>There are so many little things I love about you.</p>

        <div class="appreciation-list">
            <div class="appreciation-item">
                <span>♡</span>
                <p>Your kindness and patience.</p>
            </div>

            <div class="appreciation-item">
                <span>✿</span>
                <p>The way you make ordinary days special.</p>
            </div>

            <div class="appreciation-item">
                <span>☆</span>
                <p>Your laugh.</p>
            </div>

            <div class="appreciation-item">
                <span>☆</span>
                <p>When you roll your eyes at me.</p>
            </div>

            <div class="appreciation-item">
                <span>✿</span>
                <p>The way you support me.</p>
            </div>

            <div class="appreciation-item">
                <span>✿</span>
                <p>The way you make me feel understood.</p>
            </div>

            <div class="appreciation-item">
                <span>♡</span>
                <p>The way you make me feel appreciated.</p>
            </div>

            <div class="appreciation-item">
                <span>☆</span>
                <p>The way you make me feel safe.</p>
            </div>

            <div class="appreciation-item">
                <span>☆</span>
                <p>The way you make me feel loved.</p>
            </div>

            <div class="appreciation-item">
                <span>♡</span>
                <p>The way you look at me.</p>
            </div>  

            <div class="appreciation-item">
                <span>♡</span>
                <p>The way you boost my confidence.</p>
            </div>

            <div class="appreciation-item">
                <span>✿</span>
                <p>How your eyes sparkle whenever I cook for you.</p>
            </div>

            <div class="appreciation-item">
                <span>✿</span>
                <p>Your sense of humor.</p>
            </div>

            <div class="appreciation-item">
                <span>☆</span>
                <p>Your kisses.</p>
            </div>

            <div class="appreciation-item">
                <span>☆</span>
                <p>Your hugs.</p>
            </div>

            <div class="appreciation-item">
                <span>♡</span>
                <p>Your hair.</p>
            </div>

            <div class="appreciation-item">
                <span>✿</span>
                <p>Your smile.</p>
            </div>

            <div class="appreciation-item">
                <span>✿</span>
                <p>Your voice.</p>
            </div>

            <div class="appreciation-item">
                <span>☆</span>
                <p>Everything about you.</p>
            </div>

            <div class="appreciation-item">
                <span>♡</span>
                <p>All the little things you do.</p>
            </div>
        </div>

        </p>I could go on and on, but I think you get the idea. 
        I love you for everything you are and everything you do.♡
    `
    },

    
"petal-4": {
    title: "Our Favorite Moments ♡",
    message: `
        <div class="photo-album">

            <div class="album-photo">
                <img id="albumImage"
                     src="1.jpg"
                     alt="Our favorite memory">
            </div>

            <h3 id="albumCaption">
                A memory worth keeping ♡
            </h3>

            <div class="album-controls">
                <button id="prevPhoto">❮</button>
                <span id="photoCounter">1 / 34</span>
                <button id="nextPhoto">❯</button>
            </div>

        </div>
    `
},


    




"petal-5": {
    title: "Songs That Remind Me of You ♡",
    message: `
        <div class="music-collection">

            <div class="song-card">
                <h3>Valentine</h3>
                <p class="song-artist">Laufey</p>

                <iframe
                    style="border-radius:12px"
                    src="https://open.spotify.com/embed/track/6cx5CvFhqN19efStehJqoW"
                    width="100%"
                    height="152"
                    frameborder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy">
                </iframe>

                <p class="song-note">
                    I never thought I'd find someone like you. ♡
                </p>
            </div>


            <div class="song-card">
                <h3>Na Para Bang</h3>
                <p class="song-artist">Maria Deborah</p>

                <iframe
                    style="border-radius:12px"
                    src="https://open.spotify.com/embed/track/5U3UOiWDos9P2NWV7xTNwJ"
                    width="100%"
                    height="152"
                    frameborder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy">
                </iframe>

                <p class="song-note">
                    This probably made me realize how much you meant to me. ♡
                </p>
            </div>


            <div class="song-card">
                <h3>Bawat Piyesa</h3>
                <p class="song-artist">Munimuni</p>

                <iframe
                    style="border-radius:12px"
                    src="https://open.spotify.com/embed/track/1tC2PLqLeJXt0VlgOYpc6m"
                    width="100%"
                    height="152"
                    frameborder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy">
                </iframe>

                <p class="song-note">
                    Every piece and every part of you makes me love you more. ♡
                </p>
            </div>

        </div>
    `
},





    

"petal-6": {
    title: "A Little Something for You ♡",
    message: `
        <div class="final-video">

            <div class="video-container">
                <video
                    controls
                    playsinline
                    preload="auto"
                    width="100%">

                  <source src="./edit.mp4" type="video/mp4">

                    Your browser does not support this video.
                </video>
            </div>

            <div class="final-message">
                <h3>One Last Thing... ♡</h3>

                <p>
                    I hope this little garden made you smile.
                    Every petal, every memory, and every little
                    detail was made with you in mind. I'm sorry 
                    it doesn't look as good as I imagined it to be,
                    but I hope you can see the love and effort I put 
                    into it. You are my best side, denden.

                    Thank you for being someone worth making
                    something special for. I love you ♡
                </p>
            </div>

        </div>
    `
},

};


// OPEN POPUP WHEN A PETAL IS CLICKED
petals.forEach(function (petal) {

    petal.addEventListener("click", function () {

        const petalClass = Array.from(petal.classList)
            .find(className => petalContent[className]);

        if (!petalClass) return;

        popupTitle.textContent = petalContent[petalClass].title;

        popupMessage.innerHTML =
            petalContent[petalClass].message;
        const video = popupMessage.querySelector("video");

        if (video) {
    video.load();
}

        // Highlight selected petal
        petals.forEach(function (p) {
            p.classList.remove("selected");
        });

        petal.classList.add("selected");

        // Show popup
        letterPopup.classList.add("active");
        popupOverlay.classList.add("active");

    });

});


const albumPhotos = [
    {
        src: "1.jpg",
        caption: "♡"
    },
    {
        src: "2.jpg",
        caption: "✿"
    },
    {
        src: "3.jpg",
        caption: "☆"
    },
    {
        src: "4.jpg",
        caption: "♡"
    },
    {
        src: "5.jpg",
        caption: "✿"
    },
    {
        src: "6.jpg",
        caption: "☆"
    },
    {
        src: "7.jpg",
        caption: "♡"
    },
    {
        src: "8.jpg",
        caption: "✿"
    },
    {
        src: "9.jpg",
        caption: "☆"
    },
    {
        src: "10.jpg",
        caption: "♡"
    },
    {
        src: "11.jpg",
        caption: "✿"
    },
    {
        src: "12.jpg",
        caption: "☆"
    },
    {
        src: "13.jpg",
        caption: "♡"
    },
    {
        src: "14.jpg",
        caption: "✿"
    },
    {
        src: "15.jpg",
        caption: "☆"
    },
    {
        src: "16.jpg",
        caption: "♡"
    },
    {
        src: "17.jpg",
        caption: "✿"
    },
    {
        src: "18.jpg",
        caption: "☆"
    },
    {
        src: "19.jpg",
        caption: "♡"
    },
    {
        src: "20.jpg",
        caption: "✿"
    },
    {
        src: "21.jpg",
        caption: "☆"
    },
    {
        src: "22.jpg",
        caption: "♡"
    },
    {
        src: "23.jpg",
        caption: "✿"
    },
    {
        src: "24.jpg",
        caption: "☆"
    },
    {
        src: "25.jpg",
        caption: "♡"
    },
    {
        src: "26.jpg",
        caption: "✿"
    },
    {
        src: "27.jpg",
        caption: "☆"
    },
    {
        src: "28.jpg",  
        caption: "♡"
    },
    {
        src: "29.jpg",
        caption: "✿"
    },
    {
        src: "30.jpg",
        caption: "☆"    
    },
    {
        src: "31.jpg",
        caption: "♡"
    },
    {
        src: "32.jpg",
        caption: "✿"
    },
    {
        src: "33.jpg",
        caption: "☆"
    },
    {
        src: "34.jpg",
        caption: "♡"
    },    

];

let currentPhoto = 0;

function showPhoto(index) {

    const albumImage = document.querySelector("#albumImage");
    const albumCaption = document.querySelector("#albumCaption");
    const photoCounter = document.querySelector("#photoCounter");

    if (!albumImage) return;

    currentPhoto = index;

    albumImage.src = albumPhotos[currentPhoto].src;
    albumCaption.textContent = albumPhotos[currentPhoto].caption;

    photoCounter.textContent =
        `${currentPhoto + 1} / ${albumPhotos.length}`;
}


// NEXT PHOTO
document.addEventListener("click", function(event) {

    if (event.target.id === "nextPhoto") {

        const next = (currentPhoto + 1) % albumPhotos.length;
        showPhoto(next);

    }

    if (event.target.id === "prevPhoto") {

        const previous =
            (currentPhoto - 1 + albumPhotos.length) % albumPhotos.length;

        showPhoto(previous);

    }

});



// CLOSE POPUP
function closePopup() {

    letterPopup.classList.remove("active");
    popupOverlay.classList.remove("active");

    petals.forEach(function (petal) {
        petal.classList.remove("selected");
    });

}

closeLetter.addEventListener("click", closePopup);

popupOverlay.addEventListener("click", closePopup);


// CLOSE WITH ESCAPE KEY
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closePopup();
    }

});
