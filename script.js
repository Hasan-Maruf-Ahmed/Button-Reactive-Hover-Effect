
document.body.addEventListener('pointermove', ({ clientX: pointerX, clientY: pointerY }) => {
    const x = pointerX.toFixed(2);
    const y = pointerY.toFixed(2);

    const xp = (pointerX / window.innerWidth).toFixed(2);
    const yp = (pointerY / window.innerHeight).toFixed(2);
    
    document.documentElement.style.setProperty('--x', x);
    document.documentElement.style.setProperty('--y', y);
    document.documentElement.style.setProperty('--xp', xp);
    document.documentElement.style.setProperty('--yp', yp);
})

const buttons = document.querySelectorAll('button');
for (const button of buttons) {
    button.addEventListener('click', (e) => {
        buttons.forEach(btn => btn.classList.remove('active'));
        e.currentTarget.classList.toggle('active');
    })
}