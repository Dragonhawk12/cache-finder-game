//Oh... You're still trying to find the coordinates? This page may contain them. This is your last chance to turn back! Don't say I didn't warn you...
function loadCache1() {
    document.getElementById('cache').src = 'https://spacecoastgeostore.com/cdn/shop/files/1000016402-removebg-preview_600x600.png?v=1712782740'
    var picture = document.getElementById('cache')
  }

  function loadCache3() {
    document.getElementById('cache3').src = 'https://media.printables.com/media/prints/ff1e753e-2c36-4f06-8194-13823d33a81b/previews/thumbs/inside/1280x960/png/82609aa4-a480-451c-af46-ae98c9592eec.webp'
    var picture = document.getElementById('cache3')
  }

function showScreen(screenId) {
    // Hide all screens
    document.getElementById('title').style.display = 'none';
    document.getElementById('preface').style.display = 'none';
    document.getElementById('game1').style.display = 'none';
    document.getElementById('game2').style.display = 'none';
    document.getElementById('game3').style.display = 'none';
    document.getElementById('game4').style.display = 'none';
    document.getElementById('game5').style.display = 'none';
    document.getElementById('game6').style.display = 'none';
    document.getElementById('game7').style.display = 'none';
    document.getElementById('game8').style.display = 'none';
    document.getElementById('game9').style.display = 'none';
    document.getElementById('game10').style.display = 'none';
    document.getElementById('game11').style.display = 'none';
    document.getElementById('game12').style.display = 'none';
    document.getElementById('game13').style.display = 'none';
    document.getElementById('game14').style.display = 'none';
    document.getElementById('game15').style.display = 'none';
    document.getElementById('game16').style.display = 'none';
    document.getElementById('game17').style.display = 'none';
    document.getElementById('game18').style.display = 'none';
    document.getElementById('game19').style.display = 'none';
    document.getElementById('game20').style.display = 'none';
   
    // Show the selected screen
    document.getElementById(screenId).style.display = 'block';
  }

  //Stage 1 - 2
function nextStage1() {
  alert('You found it! On to the next!');

  showScreen('game2');
  }

  //Stage 2 - 3
  function nextStage2() {
  alert('You found it! Go on to the next!');

  showScreen('game3');
  }

  //Stage 3 - 4
  function nextStage3() {
  alert('You found it! Go on to the next!');

  showScreen('game4');
  }

   //Stage 4 - 5
  function nextStage4() {
  alert('You found it! Go on to the next!');

  showScreen('game5');
  }

  //Stage 5 - 6
  function nextStage5 () {
    alert('You found it! Go on to the next!')

    showScreen('game6');
  }

  //Stage 6 - 7
  function nextStage6 () {
    alert('You found it! Go on to the next!')

    showScreen('game7');
  }

  //Stage 7 - 8
  function nextStage7 () {
    alert("You found it! Go on to the next!")

    showScreen('game8');
  }
  //Stage 8 - 9
  function nextStage8 () {
    alert("You found it! Go on to the next!")

    showScreen('game9');
  }

  //Stage 9 - 10
  function nextStage9 () {
    alert('You found it! Go on to the next!')

    showScreen('game10');
  }

  //Stage 10 - 11
  function nextStage10 () {
    alert('You found it! Go on to the next!')

    showScreen('game11');
  }

  //Stage 11 - 12
  function nextStage11 () {
    alert('You found it! Go on to the next!')

    showScreen('game12');
  }

  //Stage 12 - 13
  function nextStage12 () {
    alert('You found it! Go on to the next!')

    showScreen('game13');
  }

  //Stage 13 - 14
  function nextStage13() {
    alert('You found it! Go on to the next!')

    showScreen('game14');
  }

  //Stage 14 - 15
  function nextStage14() {
    alert('You found it! Go on to the next!')

    showScreen('game15');
  }

  //Stage 15 - 16
  function nextStage15() {
    alert('You found it! Go on to the next!')

    showScreen('game16');
  }

  //Stage 16 - 17
  function nextStage16() {
    alert('You found it! Go on to the next!')

    showScreen('game17');
  }

  //Stage 17 - 18
  function nextStage17() {
    alert('You found it! Go on to the next!')

    showScreen('game18');
  }

  //Stage 18 - 19
  function nextStage18() {
    alert('You found it! Go on to the next!')

    showScreen('game19');
  }

  //Stage 19 - 20
  function nextStage19() {
    alert('You found it! Go on to the next!')

    showScreen('game20');
  }

  //Stage 20 - 21
  function nextStage20() {
    alert('You found the LAST CACHE! Go get your hard-earned coordinates!')

    showScreen('endScreen');
  }

  function showCoordinates() {
    alert('Coordinates: XXXXX')
  }