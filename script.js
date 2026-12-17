    // Green dot: https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz6dXsjq6jt53Yw125_-KC30xT_XKFKWlQ9XBKYn1Cow&s=10
    //Ammo can: https://tripo-public.tripo3d.ai/studio/project/23b20037-0ab8-41b4-80c9-536760f86a4f/olive-green-military-ammo-box-with-metal-latch-and-carrying-handle.webp
    //Bison tube: https://spacecoastgeostore.com/cdn/shop/files/1000016402-removebg-preview_600x600.png?v=1712782740
    // Birdhouse: https://www.barnsintobirdhouses.com/wp-content/uploads/2016/11/Tudor-birdhouse-hero-shot-1.png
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
    document.getElementById('game1').style.display = 'none';
    document.getElementById('game2').style.display = 'none';
    document.getElementById('game3').style.display = 'none';
    document.getElementById('game4').style.display = 'none';
    document.getElementById('game5').style.display = 'none';
    document.getElementById('game6').style.display = 'none';
    // Show the selected screen
    document.getElementById(screenId).style.display = 'block';
  }

  function loadPlease() {
    window.addEventListener('load', () => {
      document.getElementById('game1').classList.add('loaded');
    });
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

    //showScreen('game8');
  }