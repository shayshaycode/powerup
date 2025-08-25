document.addEventListener('DOMContentLoaded', () => {
    const buildGameBtn = document.getElementById('buildGameBtn');
    const joinGameBtn = document.getElementById('joinGameBtn');
    const howToPlayBtn = document.getElementById('howToPlayBtn');
    const fullscreenBtn = document.getElementById('fullscreenBtn');
  
    buildGameBtn.addEventListener('click', () => {
      console.log('Building a new game...');
    window.location.href = 'categories.html';
    });
  
    joinGameBtn.addEventListener('click', () => {
      console.log('Joining a game...');
      // e.g. window.location.href = 'join.html';
    });
  
    howToPlayBtn.addEventListener('click', () => {
      window.location.href = 'howtoplay.html';
    });
  
    
    
  });
  