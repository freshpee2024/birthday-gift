const allGifts = document.querySelectorAll('.birthdayGift');

allGift.forEach(item => { 
  item.addEventListener('click', function() {
  this.classList.toggle('is-tapped');
 });
});
