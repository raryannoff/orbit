// Button Section

const infoBtn = document.getElementById('infoBtn');
    const aboutPanel = document.getElementById('aboutPanel');
    const closeBtn = document.getElementById('closeBtn');


    infoBtn.addEventListener('click', () => {
        aboutPanel.style.display = 'flex'; // Using flex to match your centering rule
    });

    closeBtn.addEventListener('click', () => {
        aboutPanel.style.display = 'none';
    });

 
    aboutPanel.addEventListener('click', (e) => {
        if (e.target === aboutPanel) {
            aboutPanel.style.display = 'none';
        }
    });