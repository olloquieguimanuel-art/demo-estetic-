function showStep(id){
  document.getElementById(id).classList.remove('hidden');
  document.getElementById(id).scrollIntoView({behavior:'smooth'});
}
