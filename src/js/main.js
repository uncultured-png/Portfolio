const canvas = document.getElementById('canvas');

const fit = () => {
    canvas.style.transform = `scale(${document.documentElement.clientWidth / 1920})`;
};

fit();
addEventListener('resize', fit);
