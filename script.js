let count = 0;

document.getElementById('btn').addEventListener('click', () => {count++;
    document.getElementById('counter').textContent = 'Кликов; ' + count
});