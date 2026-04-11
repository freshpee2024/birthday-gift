const allGifts = document.querySelectorAll('.gift');

allGifts.forEach(singleBox => {
  singleBox.addEventListener('click', function() {

    allGifts.forEach(otherBox => {
      if (otherBox !== this) {
        otherBox.classList.remove('is-tapped');
      }
    });
    
    this.classList.toggle('is-tapped');
  });
});  
