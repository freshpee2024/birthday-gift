const allGifts = document.getElementById('birthdayGift');

allGift.forEach(gift => { 
  gift.addEventListener('click', function() {
  if (gift !== this) {
    gift.classList.remove('is-tapped');
 }
});

  this.classList.toggle('is-tapped');
 });
});
