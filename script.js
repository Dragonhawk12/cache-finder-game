    // Green dot: https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz6dXsjq6jt53Yw125_-KC30xT_XKFKWlQ9XBKYn1Cow&s=10
    //Ammo can: https://tripo-public.tripo3d.ai/studio/project/23b20037-0ab8-41b4-80c9-536760f86a4f/olive-green-military-ammo-box-with-metal-latch-and-carrying-handle.webp
    //Bison tube: https://spacecoastgeostore.com/cdn/shop/files/1000016402-removebg-preview_600x600.png?v=1712782740
    // Birdhouse: https://www.barnsintobirdhouses.com/wp-content/uploads/2016/11/Tudor-birdhouse-hero-shot-1.png
function loadCache1() {
    document.getElementById('cache').src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGLBiRhQimbRdt7cPtXwKeXsNroMEfT040wg45o7hqGQ&s=10'
    var picture = document.getElementById('cache')
      var x = Math.floor(Math.random()*900);
      var y = Math.floor(Math.random()*1800);
      picture.style.top = x + 'px';
      picture.style.left = y + 'px';
  }

  function loadCache2() {
    document.getElementById('cache2').src = 'https://tripo-public.tripo3d.ai/studio/project/23b20037-0ab8-41b4-80c9-536760f86a4f/olive-green-military-ammo-box-with-metal-latch-and-carrying-handle.webp'
    var picture = document.getElementById('cache')
      //var x = Math.floor(Math.random()*900);
      //var y = Math.floor(Math.random()*1800);
      picture.style.top = 800;
      picture.style.left = 800;
  }

function showScreen(screenId) {
    // Hide all screens
    document.getElementById('title').style.display = 'none';
    document.getElementById('game1').style.display = 'none';
    document.getElementById('game2').style.display = 'none';

    // Show the selected screen
    document.getElementById(screenId).style.display = 'block';
  }

  //Stage 1 - 2
function nextStage1() {
  alert('You found it! On to the next!');
  var picture = document.getElementById('cache');

  var x = Math.floor(Math.random()*900);
  var y = Math.floor(Math.random()*1800);
  picture.style.top = x + 'px';
  picture.style.left = y + 'px';

  showScreen('game2');
  }

  //Stage 2 - 3
  function nextStage2() {
  alert('You found it! Go on to the next!');
  var picture = document.getElementById('cache');

  var x = Math.floor(Math.random()*900);
  var y = Math.floor(Math.random()*1800);
  picture.style.top = x + 'px';
  picture.style.left = y + 'px';

  showScreen('game3');
  }

  //Stage 3 - 4
  function nextStage3() {
  alert('You found it! Go on to the next!');
  var picture = document.getElementById('cache');

  var x = Math.floor(Math.random()*900);
  var y = Math.floor(Math.random()*1800);
  picture.style.top = x + 'px';
  picture.style.left = y + 'px';

  showScreen('game4');
  }