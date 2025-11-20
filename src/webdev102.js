
document.writeln("<h2>testing cloud 102</h2>");
console.log("WebDev 102 script loaded successfully.");

// write me a script sleeping for 2 seconds
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

sleep(2000).then(() => {
    let message = "Welcome to script testing 102!";
    document.writeln("<p>" + message + "</p>");
    console.log("Message " + message + " displayed on the webpage after 2 seconds.");
    document.writeln("<p>End of WebDev 102 script.</p>");
});

