function loadCache() {
    document.getElementById('cache').src = 'https://tripo-public.tripo3d.ai/studio/project/23b20037-0ab8-41b4-80c9-536760f86a4f/olive-green-military-ammo-box-with-metal-latch-and-carrying-handle.webp'
}
//https://tripo-public.tripo3d.ai/studio/project/23b20037-0ab8-41b4-80c9-536760f86a4f/olive-green-military-ammo-box-with-metal-latch-and-carrying-handle.webp
function moveCache() {
  alert('You found it!')
  var picture = document.getElementById('cache')
  var x = Math.floor(Math.random()*900);
  var y = Math.floor(Math.random()*1800);
  picture.style.top = x + 'px';
  picture.style.left = y + 'px';
}