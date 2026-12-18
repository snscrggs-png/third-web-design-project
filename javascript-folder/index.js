console.log("Yes i'm working");
//NOW we need to setup the ability for our code to selectively changed the saved position values in order for it to stop at different points depending on the size of the device, specifically my phone for this situation.

/* Okay so i need to find a way to enable click-and-drag sliding on this website for the image-track element using javascript WITHOUT cheating*/

//i got the image track moving in the right directions for seemingly the right reasons, now i need to setup element stops based on the x value, so once a user scrolls to specific point, they hang there just like in the actual website
//the specific number for lemon that detmerines whether youre on a new element is about -500, set the stop based on that value if you know how to figured said stuff out

// WE GOT IT MOVING
//step 1: enable the onlcick relationship/event listener
const imageTrack = document.querySelector('.image-track');


let isMoving = false;
let startX = 0;
let savedPosition = 0;
let currentPosition = 0;
let baseValue = 0;

 const realMatrix = new DOMMatrix([1, 0, 0, 1, 0, 0]);
imageTrack.addEventListener('mousedown',  (e) => { //step 1 is right here
  e.preventDefault();
  isMoving = true;
  startX = e.clientX;
  imageTrack.style.transition = 'none'; //animation setup for instant movement
})

imageTrack.addEventListener('touchstart',  (e) => { //step 1 is right here
  isMoving = true;
  startX = e.touches[0].clientX;
  imageTrack.style.transition = 'none'; //animation setup for instant movement
}, {passive: false})

 //step 2: setup programmatic scrolling using the event listener
  window.addEventListener('mousemove', (e) => {
    if (!isMoving) return;

    const lemon = (e.clientX - startX) * 2; //lemon is now drag distance
    baseValue = savedPosition + lemon //basevalue is currentPosition
    realMatrix.e = baseValue;
    imageTrack.style.transform = realMatrix.toString();
 })

   window.addEventListener('touchmove', (e) => {
    if (!isMoving) return;
    e.preventDefault();

    const lemon = (e.touches[0].clientX - startX) * 2; //lemon is now drag distance
    baseValue = savedPosition + lemon //basevalue is currentPosition
    realMatrix.e = baseValue;
    imageTrack.style.transform = realMatrix.toString();
 }, {passive: false})

 //1. set alternate classes for elements and utillize these classes to change the position of said elements


 window.addEventListener('mouseup', () => { 
//snaps to stop when letting go 
if (!isMoving) return;
isMoving = false;
const movedFromLastStop = baseValue - savedPosition;

  if (movedFromLastStop <= -400) {
    savedPosition -= 600; // Snap forward to next stop (-600, -1200, etc.)
  } else if (movedFromLastStop >= 400) {
    savedPosition += 600; // Snap backward to previous stop
  }
  //if you dragged less than 400px... stays unchaged and snaps back...

  //Prevents scrolling past the start
 //try to reset the classes back to normal afterwards or something
if (savedPosition > 0) savedPosition = 0
  baseValue = savedPosition;
  realMatrix.e = baseValue;

  //gliding into stop animation rules in java
  imageTrack.style.transition = 'transform 0.4s ease-out';
  imageTrack.style.transform = realMatrix.toString();
 })

  window.addEventListener('touchend', () => { 
//snaps to stop when letting go 

if (!isMoving) return;
isMoving = false;
const movedFromLastStop = baseValue - savedPosition;

  if (movedFromLastStop <= -400) {
    savedPosition -= 600; // Snap forward to next stop (-600, -1200, etc.)
  } else if (movedFromLastStop >= 400) {
    savedPosition += 600; // Snap backward to previous stop
  }
  //if you dragged less than 400px... stays unchaged and snaps back...

  //Prevents scrolling past the start
 //try to reset the classes back to normal afterwards or something
if (savedPosition > 0) savedPosition = 0
  baseValue = savedPosition;
  realMatrix.e = baseValue;

  //gliding into stop animation rules in java
  imageTrack.style.transition = 'transform 0.4s ease-out';
  imageTrack.style.transform = realMatrix.toString();
 })