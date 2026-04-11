const gift = document.getElementById('birthdayGift');

gift.forEach(gift => { 
  gift.addEventListener('click', function() {
  if (gift !== this) {
    gift.classList.remove('is-tapped');
 }
});

  this.classList.toggle('is-tapped');
 });
});
