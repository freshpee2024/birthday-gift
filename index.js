const gift = document.getElementById('birthdayGift');

gift.forEach(singleBox => {
  singleBox.addEventListener('click', function() {

    gift.forEach(otherBox => {
      if (otherBox !== this) {
        otherBox.classList.remove('is-tapped');
      }
    });
    
    this.classList.toggle('is-tapped');
  });
});  
