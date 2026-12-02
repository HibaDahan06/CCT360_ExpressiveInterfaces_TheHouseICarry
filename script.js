
// Access the HTML elements

let room = document.getElementById("room");
let key = document.getElementById("key");
let door = document.getElementById("door");

let stageLabel = document.getElementById("stage-label");
let stageTitle = document.getElementById("stage-title");
let stageDescription = document.getElementById("stage-description");
let instruction = document.getElementById("instruction");

let dots = document.getElementsByClassName("dot");

// Track the current stage

let currentStage = 1;


// STAGE 1 - AN EMPTY SPACE

// Detect mouse movement inside the room

room.addEventListener("mousemove", revealKey);

// Allow touchscreen users to explore the room

room.addEventListener("touchstart", revealKeyOnTouch);

// Detect when the user selects the key

key.addEventListener("click", discoverKey);


// Reveal the key when the mouse approaches it

function revealKey(e) {

    if (currentStage === 1) {

        let keyPosition = key.getBoundingClientRect();

        let keyX = keyPosition.left + keyPosition.width / 2;
        let keyY = keyPosition.top + keyPosition.height / 2;

        let distanceX = Math.abs(e.clientX - keyX);
        let distanceY = Math.abs(e.clientY - keyY);

        if (distanceX < 110 && distanceY < 110) {

            key.style.opacity = "1";

            instruction.innerHTML =
                "Something familiar is waiting to be found.";

        } else {

            key.style.opacity = "0.08";

            instruction.innerHTML =
                "Move slowly. Look closely.";
        }
    }
}


// Reveal the key on touchscreen devices

function revealKeyOnTouch() {

    if (currentStage === 1) {

        key.style.opacity = "1";

        instruction.innerHTML =
            "Something familiar is waiting to be found.";
    }
}


// Move to Stage 2 when the key is selected

function discoverKey() {

    if (currentStage === 1) {

        key.style.opacity = "1";

        changeStage(2);
    }
}


// UPDATE THE CURRENT STAGE

function changeStage(stage) {

    currentStage = stage;

    // Update the progress indicator

    for (let i = 0; i < dots.length; i++) {

        if (i === currentStage - 1) {

            dots[i].className = "dot active";

        } else {

            dots[i].className = "dot";
        }
    }


    // Display Stage 2

    if (currentStage === 2) {

        stageLabel.innerHTML = "02 — CONNECTION";

        stageTitle.innerHTML =
            "Some doors stay with us.";

        stageDescription.innerHTML =
            "Even when we are far from them.";

        instruction.innerHTML =
            "Guide the key to the door.";

        key.style.opacity = "1";

        door.style.backgroundColor = "#79563c";
    }


    // Display Stage 3

    if (currentStage === 3) {

        stageLabel.innerHTML = "03 — HERITAGE";

        stageTitle.innerHTML =
            "Culture survives through our hands.";

        stageDescription.innerHTML =
            "Every thread carries a piece of home.";

        instruction.innerHTML =
            "Move across the fabric to reveal its threads.";

        room.className = "warm stitching";

        startEmbroidery();
    }


    // Display Stage 4

    if (currentStage === 4) {

        stageLabel.innerHTML = "04 — MEMORY";

        stageTitle.innerHTML =
            "Sometimes, home sounds like a familiar voice.";

        stageDescription.innerHTML =
            "Language carries memories across generations.";

        instruction.innerHTML =
            "Listen to the sounds that carry a sense of home.";

        room.className = "warm listening";

        voices.style.display = "block";
    }

// Display Stage 5

if (currentStage === 5) {

    stageLabel.innerHTML = "05 — BELONGING";

    stageTitle.innerHTML =
        "Home lives in the little things.";

    stageDescription.innerHTML =
        "In the things we carry and refuse to forget.";

    instruction.innerHTML =
        "Touch each object to bring its memory to life.";

    room.className = "warm collecting";

    culturalObjects.style.display = "flex";

    collectionProgress.style.display = "block";
}

// Display Stage 6

if (currentStage === 6) {

    stageLabel.innerHTML =
        "06 — THE HOUSE I CARRY";

    stageTitle.innerHTML =
        "What remains when the walls are gone?";

    stageDescription.innerHTML =
        "Is home something we can carry with us?";

    instruction.innerHTML =
        "Press and hold to release the physical house.";

    collectionProgress.style.display = "none";

    finalInteraction.style.display = "block";
}

}


// STAGE 2 - CONNECTION

// Track whether the key is being dragged

let isDragging = false;

// Detect when the user picks up the key

key.addEventListener("mousedown", startDragging);

document.addEventListener("mousemove", dragKey);

document.addEventListener("mouseup", stopDragging);


// Start dragging the key

function startDragging(e) {

    if (currentStage === 2) {

        isDragging = true;

        key.className = "dragging";

        e.preventDefault();
    }
}


// Move the key with the mouse

function dragKey(e) {

    if (isDragging === true) {

        let roomPosition = room.getBoundingClientRect();

        let x = e.clientX - roomPosition.left;
        let y = e.clientY - roomPosition.top;

        key.style.left = (x - key.offsetWidth / 2) + "px";

        key.style.top = (y - key.offsetHeight / 2) + "px";
    }
}


// Detect when the user releases the key

function stopDragging(e) {

    if (isDragging === true) {

        isDragging = false;

        key.className = "";

        let doorPosition = door.getBoundingClientRect();

        if (

            e.clientX >= doorPosition.left &&
            e.clientX <= doorPosition.right &&
            e.clientY >= doorPosition.top &&
            e.clientY <= doorPosition.bottom

        ) {

            unlockDoor();

        } else {

            instruction.innerHTML =
                "Bring the key closer to the door.";

            key.style.left = "54%";

            key.style.top = "76%";
        }
    }
}


// Open the door and transform the room

function unlockDoor() {

    currentStage = 2.5;

    door.className = "open";

    room.className = "warm";

    document.body.style.backgroundColor = "#f2e9d9";

    key.style.left = "25%";

    key.style.top = "75%";

    stageTitle.innerHTML =
        "A connection that remains.";

    stageDescription.innerHTML =
        "Distance cannot erase where we come from.";

    instruction.innerHTML =
        "Some things can never be left behind.";

    setTimeout(function() {

        changeStage(3);

    }, 4000);
}


/* Stage 3 - Heritage: Interactive Tatreez
Uses HTML Canvas, arrays, nested loops, conditional statements & mouse movement events
to create interative.

Canvas to reveal individual cross stitches & complete pattern.
*/

// Set up the embroidery canvas

// Access the HTML container holding the embroidery
let embroidery = document.getElementById("embroidery");

// Access the Canvas element from the HTML
let canvas = document.getElementById("tatreez");

// Obtain the 2D drawing context, allowing JavaScript
// to draw shapes, lines and patterns on the Canvas
let ctx = canvas.getContext("2d");

// Access the paragraph displaying completion progress
let stitchProgress = document.getElementById("stitch-progress");

// Store the position and revealed status of each stitch
let stitches = [];

// Track the number of stitches revealed by the user
let completedStitches = 0;

// Each stitch occupies a 20 by 20 pixel cell
let stitchSize = 20;

// Boolean variable tracking whether the pattern is complete
let embroideryFinished = false;


/* Create the embroidery pattern
Pattern represented using an array of strings.
Each string represents 1 horizontal row of the design.

 0 represents an empty space
 1 represents a cross-stitch

 11 rows and comlumns. This approach makes design easier to generate & modify
 without manually positioning every stitch.
*/

let pattern = [

    "00000100000",
    "00001110000",
    "00011011000",
    "10110101101",
    "01101010110",
    "11010101011",
    "01101010110",
    "10110101101",
    "00011011000",
    "00001110000",
    "00000100000"

];


/* Generate Individual Stitches

Nested loops used to go through every row & column of pattern.

Whenever value is 1, stitch object is created & added to the stitches
array.

Each object stores its x position, y position & whether the stitch
has been revealed.
*/

function startEmbroidery() {

    // Make the embroidery visible during Stage 3
    embroidery.style.display = "block";

    // Reset the stitch array and completion counter
    stitches = [];
    completedStitches = 0;
    embroideryFinished = false;

    // Outer loop moves through each row of the pattern
    for (let row = 0; row < pattern.length; row++) {

        // Inner loop moves through each column within current tpw
        for (let col = 0; col < pattern[row].length; col++) {

            // Only create a stitch when the value is 1
            if (pattern[row][col] === "1") {

                let stitch = {
                
                    // Calculate horizontal position
                    x: 10 + col * stitchSize,

                    // Calculate vertical position
                    y: 10 + row * stitchSize,
                    
                    // All stitches begin unrevealed
                    revealed: false

                };

                // Add the new stitch object to the array
                stitches.push(stitch);
            }
        }
    }

    // Draw the initial embroidery pattern
    drawEmbroidery();
}


/* Draw the fabric and stitches using Canvas
Function draws fabric background, grid & individual cross-stitches.

Called initially to display pattern & again whenever user reveals a stitch.

Canvas drawing functions such as beginPath, moveTo, lineTo and stroke are
used to create individual cross stitches.
*/

function drawEmbroidery() {

    // Clear the previous drawing so the Canvas
    // can display the updated embroidery
    ctx.clearRect(0, 0, canvas.width, canvas.height);


    // Set the background colour of the fabric
    ctx.fillStyle = "#f2e9d9";

    // Fill the entire Canvas with the background colour
    ctx.fillRect(0, 0, canvas.width, canvas.height);


    // Set the colour and thickness of the fabric grid
    ctx.strokeStyle = "#d4c1a5";
    ctx.lineWidth = 0.5;

    // Draw horizontal and vertical grid lines
    // at intervals of 20 pixels
    for (let i = 10; i <= 230; i += stitchSize) {

        // Draw vertical grid line
        ctx.beginPath();
        ctx.moveTo(i, 10);
        ctx.lineTo(i, 230);
        ctx.stroke();

        // Draw horizontal grid line       
        ctx.beginPath();
        ctx.moveTo(10, i);
        ctx.lineTo(230, i);
        ctx.stroke();
    }


    // Loop through every stitch stored in the array
    for (let i = 0; i < stitches.length; i++) {

        let stitch = stitches[i];

        // Determine the appearance of the stitch
        // depending on whether it has been revealed
        if (stitch.revealed === true) {

            // Completed stitches are thicker
            // and use a traditional burgundy colour
            ctx.strokeStyle = "#8c293d";
            ctx.lineWidth = 3;

        } else {

            // Unrevealed stitches remain thin and faint
            ctx.strokeStyle = "#d4c1a5";
            ctx.lineWidth = 1;
        }

        // Begin a new drawing path
        ctx.beginPath();

        // Draw the first diagonal line
        // from the top-left to the bottom-right
        ctx.moveTo(stitch.x + 4, stitch.y + 4);
        ctx.lineTo(stitch.x + 16, stitch.y + 16);

        // Draw the second diagonal line
        // from the top-right to the bottom-left
        ctx.moveTo(stitch.x + 16, stitch.y + 4);
        ctx.lineTo(stitch.x + 4, stitch.y + 16);

        // Render both diagonal lines to create an X
        ctx.stroke();
    }
}


/* Interactive Stitch Reveal
Event listeners detect when user moves mouse or clicks
on the Canvas.

revealStitch function calculates cursor's position & checks 
whether it's located within boundaries of unrevealed stitch.
*/

canvas.addEventListener("mousemove", revealStitch);
canvas.addEventListener("click", revealStitch);


// Reveal individual stitches

function revealStitch(e) {

    // Only allow stitching during Stage 3
    // and before the embroidery is completed
    if (currentStage === 3 && embroideryFinished === false) {

        // Obtain the Canvas position and dimensions
        // relative to the browser viewport
        let rect = canvas.getBoundingClientRect();

        // Convert browser mouse coordinates into
        // coordinates relative to the Canvas.
        // Account for the border and displayed Canvas size.
        let x = (e.clientX - rect.left - canvas.clientLeft) *
            (canvas.width / canvas.clientWidth);

        let y = (e.clientY - rect.top - canvas.clientTop) *
            (canvas.height / canvas.clientHeight);


            // Loop through all available stitches
            for (let i = 0; i < stitches.length; i++) {

            let stitch = stitches[i];

            // Check whether the cursor is inside
            // the horizontal and vertical boundaries
            // of an unrevealed stitch
            if (

                x >= stitch.x &&
                x <= stitch.x + stitchSize &&
                y >= stitch.y &&
                y <= stitch.y + stitchSize &&
                stitch.revealed === false

            ) {
                
                // Mark the selected stitch as revealed
                stitch.revealed = true;

                // Increase the completed stitch count by one
                completedStitches++;
            }
        }

        // Redraw the Canvas with the newly revealed stitches
        drawEmbroidery();

        // Update the completion percentage
        updateStitchProgress();
    }
}


// Update embroidery progress

function updateStitchProgress() {

    let percentage = Math.round(

        completedStitches / stitches.length * 100

    );

    stitchProgress.innerHTML =
        percentage + "% stitched";


    // Check whether the pattern is complete

    if (completedStitches === stitches.length) {

        finishEmbroidery();
    }
}


// Complete the embroidery

function finishEmbroidery() {

    embroideryFinished = true;

    stitchProgress.innerHTML = "Pattern complete";

    instruction.innerHTML =
        "Culture survives when we carry it forward.";

    setTimeout(function() {

        // Turn the embroidery into a wall decoration

        embroidery.className = "complete";

        room.className = "warm";

        // Move to Stage 4

        changeStage(4);

    }, 2000);
}

// STAGE 4 - LANGUAGE AND MEMORY

let voices = document.getElementById("voices");

let listenButton = document.getElementById("listen-button");

let voiceAudio = document.getElementById("voice-audio");

let arabicWord = document.getElementById("arabic-word");

let translation = document.getElementById("translation");

let audioStatus = document.getElementById("audio-status");

let continueSilent = document.getElementById("continue-silent");

// Arabic expressions and their translations

let arabicWords = [

    "أصوات من البيت",
    "دفء العائلة",
    "ذكريات لا تُنسى",
    "لغة تحمل هويتنا",
    "جذور لا تنقطع",
    "الوطن يسكن فينا",
    "مهما ابتعدنا",
    "البيت في القلب"

];

let englishWords = [

    "Voices from home",
    "The warmth of family",
    "Memories we never forget",
    "A language that carries our identity",
    "Roots that remain connected",
    "Our homeland lives within us",
    "No matter how far we go",
    "Home is in the heart"

];

// Detect when the listening button is clicked

listenButton.addEventListener("click", playVoices);

function playVoices() {

    if (currentStage === 4) {

        if (voiceAudio.paused === true) {

            voiceAudio.play().catch(function() {

                audioStatus.innerHTML =
                    "The recording is unavailable.";

                continueSilent.hidden = false;

            });

        } else {

            voiceAudio.pause();
        }
    }
}


// Start the animation when the audio plays

voiceAudio.addEventListener("play", function() {

    voices.className = "playing";

    listenButton.innerHTML = "❚❚";

    audioStatus.innerHTML = "Listening...";

});


// Stop the animation when the audio is paused

voiceAudio.addEventListener("pause", function() {

    voices.className = "";

    listenButton.innerHTML = "▶";

    audioStatus.innerHTML = "Touch to continue listening";

});

// Change the displayed words during the recording

voiceAudio.addEventListener("timeupdate", showArabicWords);

function showArabicWords() {

    if (currentStage === 4 && voiceAudio.duration > 0) {

        let sectionLength =
            voiceAudio.duration / arabicWords.length;

        let wordIndex = Math.floor(
            voiceAudio.currentTime / sectionLength
        );

        if (wordIndex >= arabicWords.length) {

            wordIndex = arabicWords.length - 1;
        }

        arabicWord.innerHTML = arabicWords[wordIndex];

        translation.innerHTML = englishWords[wordIndex];
    }
}

// Detect when the recording finishes

voiceAudio.addEventListener("ended", finishVoices);

continueSilent.addEventListener("click", finishVoices);

function finishVoices() {

    if (currentStage !== 4) {

        return;
    }

    currentStage = 4.5;

    voiceAudio.pause();

    voices.className = "";

    listenButton.innerHTML = "♥";

    arabicWord.innerHTML = "البيت في القلب";

    translation.innerHTML = "Home is in the heart.";

    audioStatus.innerHTML = "";

    continueSilent.hidden = true;

    instruction.innerHTML =
        "Some voices stay with us forever.";

    setTimeout(function() {

        voices.style.display = "none";

        room.className = "warm";

        changeStage(5);

    }, 3000);
}


// STAGE 5 - CULTURAL OBJECTS

// Access the cultural objects

let culturalObjects =
    document.getElementById("cultural-objects");

let oliveObject =
    document.getElementById("olive-object");

let coffeeObject =
    document.getElementById("coffee-object");

let photoObject =
    document.getElementById("photo-object");

let collectionProgress =
    document.getElementById("collection-progress");

let leaves = document.getElementsByClassName("leaf");


// Track the collected objects

let collectedObjects = 0;

let oliveCollected = false;

let coffeeCollected = false;

let photoCollected = false;


// OLIVE BRANCH INTERACTION

let leafCount = 0;

let growthTimer;


// Start growing leaves

oliveObject.addEventListener("click", growOlive);


function growOlive() {

    if (currentStage === 5 && oliveCollected === false) {

        clearInterval(growthTimer);

        instruction.innerHTML =
            "Our roots continue to grow.";

        growthTimer = setInterval(function() {

            if (leafCount < leaves.length) {

                leaves[leafCount].style.opacity = "1";

                leafCount++;
            }

            if (leafCount === leaves.length) {

                clearInterval(growthTimer);

                oliveCollected = true;

                oliveObject.className =
                    "memory-object collected";

                instruction.innerHTML =
                    "Our roots remain, wherever we grow.";

                collectMemory();
            }

        }, 400);
    }
}


// COFFEE CUP INTERACTION

coffeeObject.addEventListener("click", discoverCoffee);

function discoverCoffee() {

    if (currentStage === 5 && coffeeCollected === false) {

        coffeeCollected = true;

        coffeeObject.className =
            "memory-object collected";

        instruction.innerHTML =
            "Home is the warmth of being welcomed.";

        collectMemory();
    }
}


// PHOTOGRAPH INTERACTION

photoObject.addEventListener("click", discoverPhoto);

function discoverPhoto() {

    if (currentStage === 5 && photoCollected === false) {

        photoCollected = true;

        photoObject.className =
            "memory-object collected";

        instruction.innerHTML =
            "Memories keep us connected across generations.";

        collectMemory();
    }
}


// TRACK COLLECTED MEMORIES

function collectMemory() {

    collectedObjects++;

    collectionProgress.innerHTML =
        collectedObjects + " of 3 memories collected";

    if (collectedObjects === 3) {

        currentStage = 5.5;

        instruction.innerHTML =
            "You have made this space a home.";

        setTimeout(function() {

            changeStage(6);

        }, 4000);
    }
}


// STAGE 6 - THE HOUSE I CARRY

// Access the final interaction elements

let walls =
    document.getElementById("walls");

let finalInteraction =
    document.getElementById("final-interaction");

let releaseButton =
    document.getElementById("release-button");

let releaseProgress =
    document.getElementById("release-progress");

let restartButton =
    document.getElementById("restart-button");


// Track the release progress

let releaseAmount = 0;

let releaseTimer;

let houseReleased = false;


// Detect when the user holds the button

releaseButton.addEventListener("mousedown", startRelease);

releaseButton.addEventListener("touchstart", startRelease);

document.addEventListener("mouseup", stopRelease);

document.addEventListener("touchend", stopRelease);

document.addEventListener("touchcancel", stopRelease);


// Gradually release the physical house

function startRelease(e) {

    if (currentStage === 6 && houseReleased === false) {

        e.preventDefault();

        clearInterval(releaseTimer);

        instruction.innerHTML =
            "Home is more than its walls.";

        releaseTimer = setInterval(function() {

            releaseAmount += 2;

            releaseProgress.style.width =
                releaseAmount + "%";

            walls.style.opacity =
                1 - releaseAmount / 100;

            if (releaseAmount >= 100) {

                clearInterval(releaseTimer);

                finishExperience();
            }

        }, 60);
    }
}


// Stop when the user releases the button

function stopRelease() {

    clearInterval(releaseTimer);
}


// Complete the experience

function finishExperience() {

    houseReleased = true;

    finalInteraction.style.display = "none";

    walls.style.opacity = "0";

    room.className = "warm collecting released";

    stageLabel.innerHTML =
        "البيت الذي أحمله معي";

    stageTitle.innerHTML =
        "Distance does not erase belonging.";

    stageDescription.innerHTML =
        "Home is the language I speak, the traditions I preserve, the memories I inherit, and the identity I carry.";

    instruction.innerHTML =
        "Even when I am far from home, home is never far from me.";


    // Reveal the restart button

    setTimeout(function() {

        restartButton.style.display = "block";

    }, 2500);
}


// Restart the entire experience

restartButton.addEventListener("click", restartExperience);

function restartExperience() {

    location.reload();
}

