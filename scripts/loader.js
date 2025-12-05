document.addEventListener('DOMContentLoaded', function() {
    const loaderOverlay = document.createElement('div');
    loaderOverlay.className = 'loader-overlay';
    loaderOverlay.id = 'loader';
    
    loaderOverlay.innerHTML = `
        <div class="plant-loader">
            <div class="plant-pot"></div>
            <div class="plant-stem"></div>
            <div class="leaf leaf-1"></div>
            <div class="leaf leaf-2"></div>
            <div class="leaf leaf-3"></div>
        </div>
        <div class="loader-text">
            Растем для вас
            <span class="loading-dots">
                <span></span>
                <span></span>
                <span></span>
            </span>
        </div>
    `;
    
    document.body.appendChild(loaderOverlay);
    
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.classList.add('hidden');
            
            setTimeout(() => {
                loader.remove();
            }, 500);
        }
    }, 3000);
});