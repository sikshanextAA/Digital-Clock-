// 1. Get a reference to the HTML element where we will display the clock.
const clockElement = document.getElementById('digital-clock');

// 2. Define the function that updates the time.
function updateClock() {
    // Get the current date and time.
    const now = new Date();

    // Extract the hours, minutes, and seconds.
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Format the time to always have two digits (e.g., 09 instead of 9).
    // The padStart() method adds a '0' to the beginning if the string length is less than 2.
    hours = String(hours).padStart(2, '0');
    minutes = String(minutes).padStart(2, '0');
    seconds = String(seconds).padStart(2, '0');

    // Create the time string in HH:MM:SS format.
    const timeString = `${hours}:${minutes}:${seconds}`;

    // Update the text content of our clock element.
    clockElement.textContent = timeString;
}

// 3. Make the clock update every second (1000 milliseconds).
// The setInterval() function will call the updateClock function repeatedly.
setInterval(updateClock, 1000);

// 4. Call the function once immediately when the page loads.
// This prevents a 1-second delay before the clock appears.
updateClock();