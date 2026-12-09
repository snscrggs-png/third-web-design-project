console.log("Yes i'm working");

/* Okay so i need to find a way to enable click-and-drag sliding on this website for the image-track element using javascript WITHOUT cheating*/

//i got the image track moving in the right directions for seemingly the right reasons, now i need to setup element stops based on the x value, so once a user scrolls to specific point, they hang there just like in the actual website
//New bug: for some reason whenever im scrolling towards the right, the x value starts diminishing by 1 around the 4-6 hundred mark.

// WE GOT IT MOVING
//step 1: enable the onlcick relationship/event listener
const imageTrack = document.querySelector('.image-track');
const css = document.styleSheets[1];
const cssRuleList = css.cssRules;

let xValues = [];
let isMoving = false;
let x = 0;
let lemon = 0;
let mousedown = true;
imageTrack.addEventListener('mousedown', function (e) { //step 1 is right here

  mousedown = true;

  //step 2: setup programmatic scrolling using the event listener

    //1. set alternate classes for elements and utillize these classes to change the position of said elements
  imageTrack.className += ' yessir'
  console.log(this.className); 
  const yessir = document.querySelector('.yessir');
  //2. capture mouse movement from right or left to determine how the animation occurs using "mousemove"
  //theres a bug with this part where the integrity of the x values crumble once i get to a new element, lets fix that 
      imageTrack.addEventListener('mouseup', function(e) { 
    isMoving = false;
    mousedown = false;
    xValues = [];
    console.clear()
    //try to reset the classes back to normal afterwards or something
    imageTrack.className = 'image-track';
    x = 0;
    y = 0;
      console.log('over');
  })
  imageTrack.addEventListener('mousemove', function (e) {
    x = e.x;
    y = e.offsetY;
    isMoving = true;
    if (isMoving && mousedown) {
      console.log('this is the x value: ' + x);
    if (x > 0 ) {
      xValues.push(x);
      

      }
      const baseValue = xValues[0];
    if (x < baseValue) {
      lemon = -((baseValue - x) * 2);
      console.log('lemon: ' + lemon);
    }  
    if (x > baseValue && x > 0) {
      lemon = -(baseValue - x);
      console.log('lil_lemon: ' + lemon);
    
    }
    console.log(x);


  //step 3.It should go somewhere:i should code in a css transformation where i update the css transform, to move positions for a specific amount of space based on teh size of teh image elements present.
  var matrixValue = lemon;  

    console.log('this took a long time to get our hands on: ' + matrixValue);
  console.log(xValues[0]);
  console.log(lemon);

  let realMatrix = DOMMatrix.fromMatrix({
  a: 1,
  b: 0, 
  c: 0,
  d: 1,
  e: matrixValue,
  f: 0,
  is2D: true,
});
const yessircss = cssRuleList.item(10);
const declaration2 = yessircss.style;
console.log(realMatrix.is2D);
  declaration2.setProperty('transform', realMatrix.toString());
    }

  })

 imageTrack.addEventListener('mouseleave',  function (e) {
    isMoving = false;
    mousedown = false;
    //try to reset the classes back to normal afterwards or something
    imageTrack.className = 'image-track';
    x = 0;
    y = 0;
    console.log('over'); 
  })


  // adding new class



})
///heres the entire stylsheet right now that you can for any part that says CSS stylesheet
console.log(document.styleSheets[1].type)
console.log(document.styleSheets[1].href);
console.log(document.styleSheets[1].ownerNode);
  matrixValue = lemon;
//css read only information about the specific situation for our transform property in image-track

const imageTrackcss = cssRuleList.item(9);
console.log(imageTrackcss);

console.log(cssRuleList);
const declaration = imageTrackcss.style;
const matrix = declaration.getPropertyValue('transform');




//new bug, it says the matrixValue isnt defined even when it is and has global scope using VAR....  why?
// myStyles.deleteRule(0); delete rule reference

//myStyle.insertRule("#blanc { color: white }", 0); insert rule reference
//the plan im starting to consider is deleting a spcific rule and then adding it as a different situation based on the event listener but it uses index so i could just place the delete rule situation as a variable or mini-instanace to setup specificially for the event... like i could add the matrix but include the matrixalue in the iteration
