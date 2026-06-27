document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('interface-overlay');
    const mainContent = document.getElementById('main-content');
    const brandName = document.getElementById('brand-name');

    
    setTimeout(() => {
      
        overlay.classList.add('fade-out');

        
        setTimeout(() => {
            overlay.style.display = 'none';
            mainContent.classList.remove('hidden');
            
           
            setTimeout(() => {
                mainContent.classList.add('visible');
            }, 50);
        }, 500);

    }, 1500); 
});


function handleCardClick(cardElement) {
   
    cardElement.classList.toggle('flipped');

   
    const allVideos = document.querySelectorAll('video');
    allVideos.forEach(video => {
        if (!video.paused) {
            video.pause();
        }
    });
}