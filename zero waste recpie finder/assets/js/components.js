// Navigation Component
function createNavigation() {
    const currentPath = window.location.pathname;
    const navItems = [
        { path: 'index.html', label: 'Home', icon: 'fa-home' },
        { path: 'recipes.html', label: 'Find Recipes', icon: 'fa-utensils' },
        { path: 'donate.html', label: 'Donate Food', icon: 'fa-hand-holding-heart' },
        { path: 'donate-view.html', label: 'View Donations', icon: 'fa-box' },
        { path: 'about.html', label: 'About', icon: 'fa-info-circle' }
    ];

    const navHTML = `
        <header class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
            <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16">
                    <div class="flex items-center">
                        <a href="index.html" class="flex items-center space-x-2">
                            <img src="assets/images/logo.svg" alt="Leftover Lab Logo" class="h-8">
                        </a>
                    </div>
                    <div class="hidden md:flex items-center space-x-1">
                        ${navItems.map(item => `
                            <a href="${item.path}" 
                               class="group relative px-4 py-2 text-sm font-medium transition-colors ${
                                   currentPath.includes(item.path) 
                                   ? 'text-primary' 
                                   : 'text-gray-600 hover:text-primary'
                               }">
                                <span class="flex items-center space-x-2">
                                    <i class="fas ${item.icon}"></i>
                                    <span>${item.label}</span>
                                </span>
                                ${
                                    currentPath.includes(item.path)
                                    ? '<span class="absolute bottom-0 left-0 h-0.5 w-full bg-primary"></span>'
                                    : '<span class="absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all group-hover:w-full"></span>'
                                }
                            </a>
                        `).join('')}
                    </div>
                    <div class="md:hidden flex items-center">
                        <button id="mobileMenuButton" class="text-gray-600 hover:text-primary">
                            <i class="fas fa-bars text-2xl"></i>
                        </button>
                    </div>
                </div>
            </nav>
            <!-- Mobile Menu -->
            <div id="mobileMenu" class="hidden md:hidden bg-white border-t">
                <div class="px-2 pt-2 pb-3 space-y-1">
                    ${navItems.map(item => `
                        <a href="${item.path}" 
                           class="flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium ${
                               currentPath.includes(item.path)
                               ? 'text-primary bg-primary/5'
                               : 'text-gray-600 hover:text-primary hover:bg-primary/5'
                           }">
                            <i class="fas ${item.icon} w-5"></i>
                            <span>${item.label}</span>
                        </a>
                    `).join('')}
                </div>
            </div>
        </header>
        <div class="h-16"></div> <!-- Spacer for fixed header -->
    `;

    document.body.insertAdjacentHTML('afterbegin', navHTML);

    // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const isOpen = !mobileMenu.classList.contains('hidden');
            mobileMenuButton.innerHTML = isOpen 
                ? '<i class="fas fa-times text-2xl"></i>'
                : '<i class="fas fa-bars text-2xl"></i>';
        });
    }
}

// Toast Notification Component
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg text-white transform transition-all duration-300 translate-y-full opacity-0 ${
        type === 'success' ? 'bg-primary' : 'bg-red-500'
    }`;
    toast.innerHTML = `
        <div class="flex items-center space-x-2">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-full', 'opacity-0');
    });

    // Animate out
    setTimeout(() => {
        toast.classList.add('translate-y-full', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Loading Spinner Component
function createLoadingSpinner() {
    return `
        <div class="flex flex-col items-center justify-center py-12 space-y-4">
            <div class="relative w-12 h-12">
                <div class="absolute top-0 left-0 w-full h-full border-4 border-primary/20 rounded-full"></div>
                <div class="absolute top-0 left-0 w-full h-full border-4 border-transparent border-t-primary rounded-full animate-spin"></div>
            </div>
            <p class="text-gray-600 animate-pulse">Loading...</p>
        </div>
    `;
}

// Theme Toggle Component
function createThemeToggle() {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);

    const toggle = document.createElement('button');
    toggle.className = 'fixed bottom-4 left-4 p-3 rounded-full bg-white shadow-lg text-gray-600 hover:text-primary transition-colors';
    toggle.innerHTML = `<i class="fas ${theme === 'light' ? 'fa-moon' : 'fa-sun'}"></i>`;

    toggle.addEventListener('click', () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        toggle.innerHTML = `<i class="fas ${newTheme === 'light' ? 'fa-moon' : 'fa-sun'}"></i>`;
    });

    document.body.appendChild(toggle);
}

// Initialize components when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createNavigation();
    createThemeToggle();
}); 