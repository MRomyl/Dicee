// First dice roll
var randomNumber1 = Math.floor(Math.random() * 6) + 1; // Generate a random number between 1 and 6 by using Math.random() and Math.floor() functions. The +1 is added to ensure the range is from 1 to 6 instead of 0 to 5.

var randomDiceImage1 = "dice" + randomNumber1 + ".png"; // Create the file name for the first dice image based on the random number generated.

var randomImageSource1 = "images/" + randomDiceImage1; // Create the file path for the first dice image by concatenating the folder path with the file name.

var image1 = document.querySelectorAll("img")[0]; // Select the first image element in the HTML document.

image1.setAttribute("src", randomImageSource1); // Set the 'src' attribute of the first image element to the file path of the first dice image.


// Second dice roll
var randomNumber2 = Math.floor(Math.random() * 6) + 1; // Generate a random number between 1 and 6 for the second dice.

var randomDiceImage2 = "dice" + randomNumber2 + ".png"; // Create the file name for the second dice image based on the random number generated.

var randomImageSource2 = "images/" + randomDiceImage2; // Create the file path for the second dice image by concatenating the folder path with the file name.

var image2 = document.querySelectorAll("img")[1]; // Select the second image element in the HTML document.

image2.setAttribute("src", randomImageSource2); // Set the 'src' attribute of the second image element to the file path of the second dice image.



// Use if-else statements to determine the winner based on the random numbers generated for each dice and update the heading accordingly.
if (randomNumber1 > randomNumber2) {
  document.querySelector("h1").innerHTML = "Player 1 wins";
} 
else if (randomNumber2 > randomNumber1) {
  document.querySelector("h1").innerHTML = "Player 2 wins";
} 
else {
  document.querySelector("h1").innerHTML = "It's a draw!";
}