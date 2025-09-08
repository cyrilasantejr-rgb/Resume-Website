"use strict";

// Function to update the clock continuously
function updateClock() {
    var currentTimeElement = document.getElementById('currentTime');
    var countdownElements = {
        days: document.getElementById('dleft'),
        hours: document.getElementById('hleft'),
        minutes: document.getElementById('mleft'),
        seconds: document.getElementById('sleft')
    };

    // Update the current date and time
    function updateTime() {
        var now = new Date();

        // Display the current date and time
        var localDate = now.toLocaleDateString();
        var localTime = now.toLocaleTimeString();
        currentTimeElement.innerHTML = '<span>' + localDate + '</span> <span>' + localTime + '</span>';

        // Calculate time difference until next July 4th at 9:00 PM
        var j4Date = nextJuly4(now);
        j4Date.setHours(21, 0, 0, 0); // Set to July 4th at 9:00 PM

        var timeDiff = now - j4Date; // Calculate difference from now to July 4th
        var absTimeDiff = Math.abs(timeDiff); // Absolute difference

        // Calculate time left (counting up)
        var days = Math.floor(absTimeDiff / (1000 * 60 * 60 * 24));
        var hours = Math.floor((absTimeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((absTimeDiff % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((absTimeDiff % (1000 * 60)) / 1000);

        // Update countdown display
        countdownElements.days.textContent = days;
        countdownElements.hours.textContent = hours;
        countdownElements.minutes.textContent = minutes;
        countdownElements.seconds.textContent = seconds;
    }

    // Function to get next July 4th
    function nextJuly4(currentDate) {
        var year = currentDate.getFullYear();
        var j4Date = new Date(year, 6, 4); // July is month 6 (0-based index)
        
        if (currentDate.getMonth() > 6 || (currentDate.getMonth() === 6 && currentDate.getDate() > 4)) {
            j4Date.setFullYear(year + 1); // If July 4th has passed this year, set to next year
        }
        
        return j4Date;
    }

    // Update clock immediately
    updateTime();

    // Update clock every second
    setInterval(updateTime, 1000);
}

// Call the updateClock function to start the clock
updateClock()