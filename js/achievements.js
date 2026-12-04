document.querySelectorAll('.photo-stack').forEach(stack => {
    stack.addEventListener('click', () => {
        stack.classList.toggle('flipped');
    });
});