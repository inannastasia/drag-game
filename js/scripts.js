$(function () {
    console.log("Drag the Drag is ready!");

    // --- SETUP HIGH SCORE ---
    let highScore = localStorage.getItem("dragHighScore") || 0;
    $("#high-score-display").text(highScore);

    // --- SETUP AUDIO & PARTY STATE ---
    const music = document.getElementById("disco-music");
    let isPartyTime = false;

    // --- DEFINE IMAGES ---
    // Ensure these match your filenames exactly (case-sensitive)
    const idleImage = "images/ICICLE.PNG";
    const dragImage = "images/RAINBOW.PNG";
    const winImage = "images/GIRL.PNG";

    // Preload images to prevent flickering
    new Image().src = dragImage;
    new Image().src = winImage;

    // 
    // 1. MAKE DRAG QUEEN DRAGGABLE
    //
    $("#drag-queen-pic").draggable({
        containment: "#containment-wrapper", 
        scroll: false, 
        
        // EVENT: When dragging STARTS
        start: function() {
            // Change to the RAINBOW image
            $(this).attr("src", dragImage); 
            // Add a little tilt
            $(this).css("transform", "scale(1.2) rotate(5deg)"); 
        },
        
        // EVENT: While dragging is happening
        drag: function () {
            calculateScore(); 
        },
        
        // EVENT: When dragging STOPS
        stop: function () {
            calculateScore(); 
            
            // If we won, show GIRL.PNG, otherwise go back to ICICLE.PNG
            if (isPartyTime) {
                $(this).attr("src", winImage);
                $(this).css("transform", "scale(1.2) rotate(0deg)"); 
            } else {
                $(this).attr("src", idleImage);
                $(this).css("transform", "scale(1) rotate(0deg)"); 
            }
        }
    });

    //
    // 2. SCORE & EVENT CALCULATION
    //
    function calculateScore() {
        var queen = $("#drag-queen-pic");
        var container = $("#containment-wrapper");
        
        // Get positions
        var pos = queen.position();
        var containerWidth = container.width();
        var containerHeight = container.height();
        
        // Calculate score
        var score = Math.floor(pos.top + pos.left);

        // ---- CHECK FOR THE STAGE (Bottom Right Corner) ----
        if (pos.top > containerHeight * 0.6 && pos.left > containerWidth * 0.6) {
            startParty();
        } else {
            stopParty();
        }

        // ---- UI UPDATES ----
        $("#score-display").text(score);
        var percent = Math.min((score / 1000) * 100, 100);
        $("#score-progress").css("width", percent + "%");

        // Status Messages
        if (isPartyTime) {
            $("#status-message").text("💃 SHANTAY YOU STAY! 💃");
            $("#status-message").removeClass("alert-info").addClass("alert-success");
        } else if (score < 200) {
            $("#status-message").text("Sashay away...");
            $("#status-message").removeClass("alert-success").addClass("alert-info");
        } else if (score < 600) {
            $("#status-message").text("Serving looks!");
        } else {
            $("#status-message").text("She's heating up! Get to the stage!");
        }

        // Update High Score
        if (score > highScore) {
            highScore = score;
            $("#high-score-display").text(highScore);
            localStorage.setItem("dragHighScore", highScore);
        }
    }

    function startParty() {
        if (!isPartyTime) {
            isPartyTime = true;
            $("#disco-ball-container").removeClass("d-none");
            // Force image update immediately
            $("#drag-queen-pic").attr("src", winImage);
            // Play Music
            if(music) music.play().catch(e => console.log("Audio blocked:", e));
            // Add pink background
            $("body").css("background-color", "#ffebf5");
        }
    }

    function stopParty() {
        if (isPartyTime) {
            isPartyTime = false;
            $("#disco-ball-container").addClass("d-none");
            if(music) {
                music.pause();
                music.currentTime = 0;
            }
            $("body").css("background-color", "transparent"); 
        }
    }
});