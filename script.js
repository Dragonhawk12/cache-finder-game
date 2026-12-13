function loadCache() {
    document.getElementById('cache').src = 'https://spacecoastgeostore.com/cdn/shop/files/1000016402-removebg-preview_600x600.png?v=1712782740'
    //Ammo can: https://tripo-public.tripo3d.ai/studio/project/23b20037-0ab8-41b4-80c9-536760f86a4f/olive-green-military-ammo-box-with-metal-latch-and-carrying-handle.webp
    //Bison tube: https://spacecoastgeostore.com/cdn/shop/files/1000016402-removebg-preview_600x600.png?v=1712782740
    var picture = document.getElementById('cache')
      var x = Math.floor(Math.random()*900);
      var y = Math.floor(Math.random()*1800);
      picture.style.top = x + 'px';
      picture.style.left = y + 'px';
  }

function showScreen(screenId) {
    // Hide all screens
    document.getElementById('title').style.display = 'none';
    document.getElementById('game1').style.display = 'none';

    // Show the selected screen
    document.getElementById(screenId).style.display = 'block';
  }

function nextStage() {
  alert('You found it!')
  var picture = document.getElementById('cache')

  var x = Math.floor(Math.random()*900);
  var y = Math.floor(Math.random()*1800);
  picture.style.top = x + 'px';
  picture.style.left = y + 'px';
}