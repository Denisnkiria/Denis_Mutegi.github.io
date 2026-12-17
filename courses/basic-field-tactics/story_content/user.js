window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
window.Script1 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script2 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script3 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#043E42"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "100px"; // BORDER RADIUS.
const progress = "Progress"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script4 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script5 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script6 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script7 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script8 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script9 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script10 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script11 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script12 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script13 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script14 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script15 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script16 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script17 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script18 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script19 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script20 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script21 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script22 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script23 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script24 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script25 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script26 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script27 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script28 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script29 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script30 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script31 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script32 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script33 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script34 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script35 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script36 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script37 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script38 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script39 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script40 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script41 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script42 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script43 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script44 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script45 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script46 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script47 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script48 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script49 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script50 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script51 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script52 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script53 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script54 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script55 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script56 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script57 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script58 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script59 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script60 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script61 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script62 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script63 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script64 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script65 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script66 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script67 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script68 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script69 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script70 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script71 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script72 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script73 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

window.Script74 = function()
{
  const container = document.getElementById("links-right"); // Container for the buttons
const bgColour = "#F6F9FB"; // BACKGROUND COLOUR.
const barColour = "#F60443"; // PROGRESS COLOUR.
const compColour = "#00FF40"; // COMPLETED COLOUR (will not change if empty).
const borderRad = "80px"; // BORDER RADIUS.
const progress = "Progress1"; // PROGRESS VARIABLE (Case Sensitive).
const player = GetPlayer();
let scale = player.GetVar(progress);
let testElement = !!document.getElementById("pBar"); // Test to see if the bar already exists.
if (!testElement) { // If bar doesn't exist
    // Create a container for the Progress Bar
    let progressBarContainer = document.createElement("div");
    progressBarContainer.id = "progressBarContainer";
    progressBarContainer.style.display = "flex";
    progressBarContainer.style.alignItems = "center";
    progressBarContainer.style.justifyContent = "flex-end";
    progressBarContainer.style.flexDirection = "row-reverse";
    progressBarContainer.style.height = "15px";
    progressBarContainer.style.transform = "translate(20px,3px)";
    
    // Create the background element for the Progress Bar
    let bgBar = document.createElement("div");
    bgBar.id = "bgBar";
    bgBar.style.width = "100%";
    bgBar.style.height = "100%";
    bgBar.style.backgroundColor = bgColour;
    bgBar.style.borderRadius = borderRad;

    // Create the progress element of the Progress Bar
    let pBar = document.createElement("div");
    pBar.id = "pBar";
    pBar.style.width = scale + "%";
    pBar.style.height = "100%";
    pBar.style.backgroundColor = barColour;
    pBar.style.borderRadius = borderRad;
    pBar.style.position = "absolute";

    // Set the max width for the progress bar (e.g., 300px)
    progressBarContainer.style.maxWidth = "20%";

    // Insert the background and progress elements into the container
    progressBarContainer.appendChild(bgBar);
    progressBarContainer.appendChild(pBar);

    // Insert the progressBarContainer into the "links-right" element
    container.appendChild(progressBarContainer);

    // Check and set the display property for the "links-right" element
    const linksRightDisplayStyle = window.getComputedStyle(container).getPropertyValue("display");
    if (linksRightDisplayStyle === "none") {
        container.style.display = "block";
    }
} else { // If it does exist
    document.getElementById('pBar').style.width = scale + "%"; // Update the width
}
if (scale == 100 && compColour) {
    document.getElementById('pBar').style.backgroundColor = compColour;
}
}

};
