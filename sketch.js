/*

- Copy your game project code into this file
- for the p5.Sound library look here https://p5js.org/reference/#/libraries/p5.sound
- for finding cool sounds perhaps look here
https://freesound.org/


*/


var GCX;
var GCY;
var FPY;

var isLeft;
var isRight
var isPlummeting
var isFalling

var COINS;

var canyons;

var tree_x
var tree_y

var cloud;
var cloud_x;

var platforms
var enemies


var MT;
var MT_x

var camera_x

var game_score
var flagpole
var lives
var jumpSound;

function preload() {
	soundFormats('mp3', 'wav');

	//load your sounds here
	jumpSound = loadSound('assets/jump.wav');
	jumpSound.setVolume(0.1);
}


function setup() {
	createCanvas(1024, 576);
	FPY = height * 3 / 4;
	startGame()
}

function draw() {

	///////////DRAWING CODE//////////

	background(100, 155, 255); //fill the sky blue


	//Life Tokens
	lifeTokens()

	//Ground
	noStroke();
	fill(0, 155, 0);
	rect(0, FPY, width, height - FPY); //draw some green ground

	// camera 
	camera_x = GCX - (width / 2)
	push()
	translate(-camera_x, 0)

	//MT   /////////////////////////////////////////////////////////////////////
	drawMountains()

	//tree
	drawTrees()


	// Cloud   /////////////////////////////////////////////////////////////////////
	drawClouds();

	// Plaforms ///////////////////////////////////////////////////////////////

	for (var i = 0; i < platforms.length; i++) {
		platforms[i].draw();
	}

	//COIN
	//drawCollectable(COINS[i]) is in the check funtion for it to work
	for (var i = 0; i < COINS.length; i++) {

		if (!COINS[i].F) {
			drawCollectable(COINS[i])
			checkCollectable(COINS[i])
		}

	}
	// Canyon   /////////////////////////////////////////////////////////////////////
	for (var i = 0; i < canyons.length; i++) {
		drawCanyon(canyons[i])
		checkCanyon(canyons[i])
	}

	//flag
	renderFlagpole()

	//Lives
	checkPlayerDie()

	// GameCharacter()
	gameCharacter()

	////enemies
	for (var i = 0; i < enemies.length; i++) {
		enemies[i].draw()

		var isContact =
			enemies[i].checkContact(GCX, GCY)

		if (isContact) {
			if (lives > 0) {
				//lives -=1
				lives = lives - 1
				GCX = width / 2


			}

		}

	}
	pop()

	if (lives < 1) {
		fill(255, 0, 0)
		textSize(50)
		text('Game over. Press space to continue', 120, 200)
		return;
	}
	if (flagpole.isReached) {
		fill(255, 0, 0)
		textSize(50)
		text('Level complete. Press space to continue.', 120, 200)
		return;
	}


	//isPlummeting
	//checkCanyon() no need for it in (it is in the canyon part)
	if (flagpole.isReached == false) {
		checkflagpolea()

	}


	///////////INTERACTION CODE//////////
	//Put conditional statements to move the game character below here
	if (isLeft == true) {
		GCX -= 5
	}

	if (isRight == true) {
		GCX += 5

	}


	if (GCY < FPY) {
		var isContact = false;
		for (var i = 0; i < platforms.length; i++) {
			if (platforms[i].checkContact(GCX, GCY) == true) {
				isContact = true
				break
			}
		}
		if (isContact == false) {
			GCY += 2.5
			isFalling == true
		}
	}
	else {
		isFalling = false;
	}
}
function drawClouds() {
	for (var i = 0; i < cloud_x.length; i++) {
		fill(255, 255, 255, 230);
		ellipse(cloud_x[i], cloud.y, cloud.size);
		ellipse(cloud_x[i] + 30, cloud.y, cloud.size - 10);
		ellipse(cloud_x[i] - 30, cloud.y, cloud.size - 10);
	}
}
function drawMountains() {
	for (var i = 0; i < MT_x.length; i++) {
		fill(47, 79, 79);
		triangle(MT_x[i], MT.y, MT_x[i] + 100, MT.y - 200, MT_x[i] + 200, MT.y);
		//triangle(500,432,600,200,700,432);
		fill(255, 255, 255, 180);
		triangle(MT_x[i] + 80, MT.y - 160, MT_x[i] + 100, MT.y - 200, MT_x[i] + 120, MT.y - 160);
		// triangle(570,270,600,200,630,270);
	}
}

function drawTrees() {
	for (var i = 0; i < tree_x.length; i++) {
		//Wood
		fill(130, 109, 40);
		rect(tree_x[i] - 30, tree_y - 5, 60, 150);
		//Branch
		fill(0, 128, 0);
		triangle(tree_x[i] + 90, tree_y, tree_x[i] - 90, tree_y, tree_x[i], tree_y - 90);
		triangle(tree_x[i] + 90, tree_y + 50, tree_x[i] - 90, tree_y + 50, tree_x[i], tree_y - 50);
	}

}

function startGame() {
	GCX = width / 2;
	GCY = FPY;

	isLeft = false;
	isRight = false;
	isPlummeting = false;
	isFalling = false;

	COINS = [{ x: 200, y: 400, size: 50, F: false }, { x: 980, y: 400, size: 50, F: false }, { x: 1380, y: 400, size: 50, F: false },
	{ x: 30, y: 400, size: 50, F: false }]

	Tokens = [{ x: 80, y: 40, size: 20, }, { x: 105, y: 40, size: 20, }, { x: 130, y: 40, size: 20, },]

	canyons = [
		{
			x: 280,
			y: (height / 3) * 2.25,
			width: 100,
			height: 180,
		},
		{
			x: 580,
			y: (height / 3) * 2.25,
			width: 100,
			height: 180,
		},
		{
			x: 1180,
			y: (height / 3) * 2.25,
			width: 100,
			height: 180,
		}
	]


	tree_x = [450, 840, 1200, 1560]
	tree_y = FPY - 145

	cloud = {
		y: 90,
		size: 60
	}
	cloud_x = [150, 300, 550, 700, 900, 1150, 1300, 1450]

	MT = {

		y: (height / 3) * 2.25,
	}
	MT_x = [50, 560, 950, 1300]

	camera_x = 0


	platforms = []
	platforms.push(createPlatform(70, FPY - 100, 100))
	platforms.push(createPlatform(540, FPY - 100, 250))
	platforms.push(createPlatform(1100, FPY - 100, 220))

	enemies = []
	enemies.push(new Enemy(100, FPY - 10, 100))
	enemies.push(new Enemy(750, FPY - 10, 150))
	enemies.push(new Enemy(1000, FPY - 10, 130))
	enemies.push(new Enemy(1400, FPY - 10, 100))



	game_score = 0
	lives = 3

	flagpole = {
		isReached: false,
		x_pos: 1700

	}
}

function drawCollectable(COINS) {
	fill(255, 215, 0);
	ellipse(COINS.x, COINS.y, COINS.size);
	fill(184, 134, 11, 150);
	ellipse(COINS.x, COINS.y, COINS.size - 25);

}


function checkCollectable(COINS) {
	if (dist(COINS.x, COINS.y, GCX, GCY) < COINS.size) {
		COINS.F = true;
		game_score += 1
	}

	if (COINS.F == false) {
		drawCollectable(COINS)
	}
}

function drawCanyon(canyons) {
	fill(130, 109, 40);
	rect(canyons.x + 5, canyons.y, canyons.width, canyons.height);
	fill(0, 155, 255);
	rect(canyons.x + 15, canyons.y, canyons.width - 20, canyons.height);

}
function checkCanyon(canyons) {
	if (GCX > canyons.x + 5 && GCX < canyons.x + canyons.width - 5 && GCY >= FPY) {
		isPlummeting = true;
	}
	else {
		isPlummeting = false;
	}
	if (isPlummeting) {
		GCY += 10;
		isLeft = false;
		isRight = false;
	}
}

function createPlatform(x, y, length) {
	var p = {
		x: x,
		y: y,
		length: length,
		draw: function () {
			fill(178, 34, 34)
			rect(this.x, this.y, this.length, 20, 5);
			fill(255, 255, 255)
			rect(this.x, this.y + 15, this.length, 5);


		},

		checkContact: function (GCX, GCY) {
			if (GCX > this.x && GCX < this.x + this.length) {
				var d = this.y - GCY;
				if (d >= 0 && d < 5) {
					return true;
				}
			}
			return false
		}
	}
	return p;
}


function Enemy(x, y, range) {
	this.x = x;
	this.y = y;
	this.range = range;


	this.currentX = x;
	this.inc = 1

	this.update = function () {
		this.currentX += this.inc;

		if (this.currentX >= this.x + this.range) {
			this.inc = -1
		}
		else if (this.currentX < this.x) {
			this.inc = 1
		}
	}
	this.draw = function () {
		this.update()
		fill(255, 0, 0)
		ellipse(this.currentX, this.y, 40)
		fill(255, 255, 0)
		ellipse(this.currentX - 7, this.y - 5, 8)
		ellipse(this.currentX + 7, this.y - 5, 8)
		triangle(this.currentX - 3, this.y, this.currentX + 3, this.y, this.currentX, this.y + 6)
		fill(30, 144, 255)
		triangle(this.currentX - 23, this.y - 23, this.currentX + 23, this.y - 23, this.currentX, this.y - 8)


	}
	this.checkContact = function (GCX, GCY) {
		var d = dist(GCX, GCY, this.currentX, this.y)
		if (d < 30) {
			return true;
		}

		return false;
	}
}



function renderFlagpole() {
	push()
	strokeWeight(5)
	stroke(100)
	line(flagpole.x_pos, FPY, flagpole.x_pos, FPY - 250)
	fill(0, 255, 0)
	noStroke()
	if (flagpole.isReached) {
		rect(flagpole.x_pos, FPY - 250, 70, 50)
	}
	else {
		rect(flagpole.x_pos, FPY - 50, 70, 50)
	}

	pop()
}

function checkflagpolea() {
	var d = abs(GCX - flagpole.x_pos);

	if (d < 15) {
		flagpole.isReached = true
	}


}

function checkPlayerDie() {

	if (lives > 0 && GCY > height) {
		lives -= 1
		GCY = FPY
		GCX = width / 2
	}


}

function lifeTokens() {
	fill(255)
	noStroke()
	textSize(20)
	text("Score:" + " " + game_score, 20, 25)
	text("lives:" + " ", 20, 45)

	if (lives == 3) {
		for (var i = 0; i < Tokens.length; i++) {
			fill(255, 19, 19)
			ellipse(Tokens[i].x, Tokens[i].y, Tokens[i].size)
		}

	}
	if (lives == 2) {
		for (var i = 0; i < 2; i++) {
			fill(255, 19, 19)
			ellipse(Tokens[i].x, Tokens[i].y, Tokens[i].size)
		}
	}
	if (lives == 1) {
		for (var i = 0; i < 1; i++) {
			fill(255, 19, 19)
			ellipse(Tokens[i].x, Tokens[i].y, Tokens[i].size)


		}
	}
	if (lives == 0) {
		GCY = GCY + 600
		fill(255, 0, 0)
		textSize(50)
		text('Game over. Press space to continue', 120, 200)

	}
}
function keyPressed() {
	// if statements to control the animation of the character when
	// keys are pressed.

	if (key == 'a') {
		isLeft = true;
	}
	else if (key == 'd') {
		isRight = true;
	}
	if (key == 'w' && GCY == FPY) {
		GCY -= 125
		isPlummeting = true
		jumpSound.play()
	}
	// Check if spacebar is pressed
	if (keyCode === 32) {
		// If the player wins or loses, reset the game
		if (lives < 1 || flagpole.isReached) {
			startGame();
		}
	}



}

function keyReleased() {
	// if statements to control the animation of the character when
	// keys are released.

	console.log("keyReleased: " + key);
	console.log("keyReleased: " + keyCode);


	if (key == 'a') {
		isLeft = false;
	}
	else if (key == 'd') {
		isRight = false;
	}
	if (key == 'w') {
		isPlummeting = false
	}


}


function gameCharacter() {
	//the game character
	if (isLeft && isFalling) {
		// add your jumping-left code
		fill(23, 64, 5);
		ellipse(GCX, GCY - 55, 25, 35)
		//Body
		rect(GCX - 7, GCY - 55, 15, 40);
		//the Black Face 
		fill(0)
		ellipse(GCX + 8, GCY - 55, 10, 20)
		//legs
		rect(GCX - 3, GCY - 15, 8, 7);
		//eyes
		fill(255, 205, 0);
		ellipse(GCX + 8, GCY - 56, 5, 7)
		//Hands
		fill(23, 100, 5);
		rect(GCX - 3, GCY - 40, 6, 13);
		fill(0);
		rect(GCX - 3, GCY - 48, 6, 8);
	}
	else if (isRight && isFalling) {
		// add your jumping-right code
		fill(23, 64, 5);
		ellipse(GCX, GCY - 55, 25, 35)
		//Body
		rect(GCX - 7, GCY - 55, 15, 40);
		//the Black Face 
		fill(0)
		ellipse(GCX - 8, GCY - 55, 10, 20)
		//legs
		rect(GCX - 3, GCY - 15, 8, 7);
		//eyes
		fill(255, 205, 0);
		ellipse(GCX - 8, GCY - 56, 5, 7)
		//Hands
		fill(23, 100, 5);
		rect(GCX - 3, GCY - 40, 6, 13);

		fill(0);
		rect(GCX - 3, GCY - 48, 6, 8);
	}
	else if (isLeft) {
		// add your walking left code
		fill(23, 64, 5);
		ellipse(GCX, GCY - 45, 25, 35)
		//Body
		rect(GCX - 7, GCY - 45, 15, 40);
		//the Black Face 
		fill(0)
		ellipse(GCX - 8, GCY - 45, 10, 20)
		//legs
		rect(GCX - 5, GCY - 5, 10, 7);
		//eyes
		fill(255, 205, 0);
		ellipse(GCX - 8, GCY - 46, 5, 7)

		//Hands
		fill(23, 100, 5);
		rect(GCX - 3, GCY - 30, 6, 13);

		fill(0);
		rect(GCX - 3, GCY - 18, 6, 8);
	}
	else if (isRight) {
		// add your walking right code

		fill(23, 64, 5);
		ellipse(GCX, GCY - 45, 25, 35)
		//Body
		rect(GCX - 7, GCY - 45, 15, 40);
		//the Black Face 
		fill(0)
		ellipse(GCX + 8, GCY - 45, 10, 20)
		//legs
		rect(GCX - 5, GCY - 5, 10, 7);

		//eyes
		fill(255, 205, 0);
		ellipse(GCX + 8, GCY - 46, 5, 7)

		//Hands
		fill(23, 100, 5);
		rect(GCX - 3, GCY - 30, 6, 13);

		fill(0);
		rect(GCX - 3, GCY - 18, 6, 8);
	}
	else if (isFalling || isPlummeting) {
		// add your jumping facing forwards code
		fill(23, 64, 5);
		ellipse(GCX, GCY - 55, 40, 35)
		//Body
		rect(GCX - 13, GCY - 55, 26, 40);
		//the Black Face 
		fill(0)
		ellipse(GCX, GCY - 55, 30, 20)
		//legs
		rect(GCX - 16.5, GCY - 15, 10, 7);
		rect(GCX + 7.5, GCY - 15, 10, 7);
		//eyes
		fill(255, 205, 0);
		ellipse(GCX - 5, GCY - 56, 7, 5)
		ellipse(GCX + 5, GCY - 56, 7, 5)
		//Hands
		fill(23, 100, 5);
		rect(GCX + 13, GCY - 40, 6, 13);
		rect(GCX - 19, GCY - 40, 6, 13);
		fill(0);
		rect(GCX + 13, GCY - 28, 6, 8);
		rect(GCX - 19, GCY - 28, 6, 8);
	}
	else {
		// add your standing front facing code

		//the Green part of the face
		fill(23, 64, 5);
		ellipse(GCX, GCY - 45, 40, 35)
		//Body
		rect(GCX - 13, GCY - 45, 26, 40);
		//the Black Face 
		fill(0)
		ellipse(GCX, GCY - 45, 30, 20)
		//legs
		rect(GCX - 13, GCY - 5, 10, 7);
		rect(GCX + 3, GCY - 5, 10, 7);
		//eyes
		fill(255, 205, 0);
		ellipse(GCX - 5, GCY - 46, 7, 5)
		ellipse(GCX + 5, GCY - 46, 7, 5)
		//Hands
		fill(23, 100, 5);
		rect(GCX + 13, GCY - 30, 6, 13);
		rect(GCX - 19, GCY - 30, 6, 13);
		fill(0);
		rect(GCX + 13, GCY - 18, 6, 8);
		rect(GCX - 19, GCY - 18, 6, 8);
	}
}
