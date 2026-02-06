// Main JavaScript file for common functionality

// Mobile menu toggle
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const backdrop = document.getElementById('mobileMenuBackdrop');
    
    if (menu && backdrop) {
        // Check if menu is hidden
        const hasHiddenClass = menu.classList.contains('hidden');
        const hasTranslateClass = menu.classList.contains('-translate-x-full');
        const hasDisplayNone = menu.style.display === 'none';
        const isHidden = hasHiddenClass || hasTranslateClass || hasDisplayNone;
        
        if (isHidden) {
            // Open menu - ensure backdrop is shown first
            backdrop.classList.remove('hidden');
            backdrop.style.display = 'block';
            backdrop.style.pointerEvents = 'auto';
            backdrop.style.zIndex = '64';
            backdrop.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
            backdrop.style.opacity = '1';
            backdrop.style.visibility = 'visible';
            
            // Then show menu
            menu.classList.remove('hidden');
            menu.style.display = 'block';
            menu.style.pointerEvents = 'auto';
            menu.style.zIndex = '65';
            menu.style.backgroundColor = '#ffffff';
            menu.style.position = 'fixed';
            menu.style.top = '0';
            menu.style.left = '0';
            menu.style.height = '100vh';
            menu.style.width = '20rem';
            menu.style.opacity = '1';
            menu.style.visibility = 'visible';
            
            // Trigger slide-in animation
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    menu.classList.remove('-translate-x-full');
                });
            });
            // Prevent body scroll when menu is open
            document.body.style.overflow = 'hidden';
        } else {
            // Close menu
            menu.classList.add('-translate-x-full');
            backdrop.style.pointerEvents = 'none';
            backdrop.style.opacity = '0';
            backdrop.style.visibility = 'hidden';
            menu.style.pointerEvents = 'none';
            // Wait for animation to complete before hiding backdrop
            setTimeout(() => {
                backdrop.classList.add('hidden');
                backdrop.style.display = 'none';
                backdrop.style.opacity = '0';
                backdrop.style.visibility = 'hidden';
                menu.classList.add('hidden');
                menu.style.display = 'none';
                menu.style.opacity = '0';
                menu.style.visibility = 'hidden';
                document.body.style.overflow = '';
            }, 300);
        }
    }
}

// Tablet menu toggle
function toggleTabMenu() {
    const menu = document.getElementById('tabMenu');
    const backdrop = document.getElementById('tabMenuBackdrop');
    
    if (menu && backdrop) {
        // Check if menu is hidden - menu is hidden if it has 'hidden' class OR '-translate-x-full' class
        // Also check display style as fallback
        const hasHiddenClass = menu.classList.contains('hidden');
        const hasTranslateClass = menu.classList.contains('-translate-x-full');
        const hasDisplayNone = menu.style.display === 'none';
        const isHidden = hasHiddenClass || hasTranslateClass || hasDisplayNone;
        
        if (isHidden) {
            // Open menu - ensure backdrop is shown first
            backdrop.classList.remove('hidden');
            backdrop.style.display = 'block';
            backdrop.style.pointerEvents = 'auto';
            backdrop.style.zIndex = '9998';
            backdrop.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
            backdrop.style.opacity = '1';
            backdrop.style.visibility = 'visible';
            
            // Then show menu
            menu.classList.remove('hidden');
            menu.style.display = 'block';
            menu.style.pointerEvents = 'auto';
            menu.style.zIndex = '9999';
            menu.style.backgroundColor = '#ffffff';
            menu.style.position = 'fixed';
            menu.style.top = '0';
            menu.style.left = '0';
            menu.style.height = '100vh';
            menu.style.width = '20rem';
            menu.style.opacity = '1';
            menu.style.visibility = 'visible';
            
            // Trigger slide-in animation
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    menu.classList.remove('-translate-x-full');
                });
            });
            // Prevent body scroll when menu is open
            document.body.style.overflow = 'hidden';
        } else {
            // Close menu
            menu.classList.add('-translate-x-full');
            backdrop.style.pointerEvents = 'none';
            backdrop.style.opacity = '0';
            backdrop.style.visibility = 'hidden';
            menu.style.pointerEvents = 'none';
            // Wait for animation to complete before hiding backdrop
            setTimeout(() => {
                backdrop.classList.add('hidden');
                backdrop.style.display = 'none';
                backdrop.style.opacity = '0';
                backdrop.style.visibility = 'hidden';
                menu.classList.add('hidden');
                menu.style.display = 'none';
                menu.style.opacity = '0';
                menu.style.visibility = 'hidden';
                document.body.style.overflow = '';
            }, 300);
        }
    }
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuButton = document.getElementById('menuButton');
    const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
    const tabMenu = document.getElementById('tabMenu');
    const tabMenuButton = document.getElementById('tabMenuButton');
    
    // Close mobile menu
    if (mobileMenu && menuButton) {
        const isMenuOpen = mobileMenu && !mobileMenu.classList.contains('hidden') && !mobileMenu.classList.contains('-translate-x-full');
        
        if (isMenuOpen && 
            !mobileMenu.contains(e.target) && 
            !menuButton.contains(e.target) &&
            (!mobileMenuBackdrop || !mobileMenuBackdrop.contains(e.target))) {
            toggleMobileMenu();
        }
    }
    
    // Close tablet menu
    if (tabMenu && tabMenuButton) {
        const backdrop = document.getElementById('tabMenuBackdrop');
        const isMenuOpen = tabMenu && !tabMenu.classList.contains('hidden') && !tabMenu.classList.contains('-translate-x-full');
        
        if (isMenuOpen && 
            !tabMenu.contains(e.target) && 
            !tabMenuButton.contains(e.target) &&
            (!backdrop || !backdrop.contains(e.target))) {
            toggleTabMenu();
        }
    }
});

// Image upload preview
function previewImage(input, previewId) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById(previewId).src = e.target.result;
            document.getElementById(previewId).classList.remove('hidden');
        };
        reader.readAsDataURL(input.files[0]);
    }
}

// Multiple image upload preview
function previewMultipleImages(input, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (input.files) {
        Array.from(input.files).forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = function(e) {
                const div = document.createElement('div');
                div.className = 'relative group';
                div.innerHTML = `
                    <img src="${e.target.result}" class="w-full h-32 object-cover rounded-lg">
                    <button type="button" onclick="removeImage(this)" class="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                `;
                container.appendChild(div);
            };
            reader.readAsDataURL(file);
        });
    }
}

function removeImage(button) {
    button.closest('.relative').remove();
}

// Price range slider
function updatePriceRange() {
    const minPrice = document.getElementById('minPrice');
    const maxPrice = document.getElementById('maxPrice');
    const minValue = document.getElementById('minValue');
    const maxValue = document.getElementById('maxValue');
    
    if (minPrice && minValue) {
        minValue.textContent = `$${minPrice.value}`;
    }
    if (maxPrice && maxValue) {
        maxValue.textContent = `$${maxPrice.value}`;
    }
}

// Toggle filters
function toggleFilters() {
    const filters = document.getElementById('filters');
    if (filters) {
        filters.classList.toggle('hidden');
    }
}

// View toggle (list/grid)
function toggleView(viewType) {
    const gridView = document.getElementById('gridView');
    const listView = document.getElementById('listView');
    
    if (viewType === 'grid') {
        if (gridView) gridView.classList.remove('hidden');
        if (listView) listView.classList.add('hidden');
        localStorage.setItem('viewPreference', 'grid');
    } else {
        if (gridView) gridView.classList.add('hidden');
        if (listView) listView.classList.remove('hidden');
        localStorage.setItem('viewPreference', 'list');
    }
}

// Ensure backdrop is hidden on page navigation
window.addEventListener('pageshow', (event) => {
    const tabMenu = document.getElementById('tabMenu');
    const tabMenuBackdrop = document.getElementById('tabMenuBackdrop');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
    
    if (tabMenuBackdrop) {
        tabMenuBackdrop.classList.add('hidden');
        tabMenuBackdrop.style.display = 'none';
        tabMenuBackdrop.style.opacity = '0';
        tabMenuBackdrop.style.visibility = 'hidden';
        tabMenuBackdrop.style.pointerEvents = 'none';
    }
    if (tabMenu) {
        tabMenu.classList.add('hidden');
        tabMenu.classList.add('-translate-x-full');
        tabMenu.style.display = 'none';
        tabMenu.style.opacity = '0';
        tabMenu.style.visibility = 'hidden';
        tabMenu.style.pointerEvents = 'none';
    }
    if (mobileMenu) {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.add('-translate-x-full');
        mobileMenu.style.display = 'none';
        mobileMenu.style.opacity = '0';
        mobileMenu.style.visibility = 'hidden';
        mobileMenu.style.pointerEvents = 'none';
    }
    if (mobileMenuBackdrop) {
        mobileMenuBackdrop.classList.add('hidden');
        mobileMenuBackdrop.style.display = 'none';
        mobileMenuBackdrop.style.opacity = '0';
        mobileMenuBackdrop.style.visibility = 'hidden';
        mobileMenuBackdrop.style.pointerEvents = 'none';
    }
    document.body.style.overflow = '';
});

// Load saved view preference
window.addEventListener('DOMContentLoaded', () => {
    const savedView = localStorage.getItem('viewPreference');
    if (savedView) {
        toggleView(savedView);
    }
    
    // Ensure dropdowns are hidden on page load
    const homeDropdown = document.getElementById('homeDropdown');
    const accountDropdown = document.getElementById('accountDropdown');
    const homeArrow = document.getElementById('homeDropdownArrow');
    const accountArrow = document.getElementById('accountDropdownArrow');
    
    if (homeDropdown) {
        homeDropdown.classList.add('hidden');
    }
    if (accountDropdown) {
        accountDropdown.classList.add('hidden');
    }
    if (homeArrow) {
        homeArrow.style.transform = 'rotate(0deg)';
    }
    if (accountArrow) {
        accountArrow.style.transform = 'rotate(0deg)';
    }
    
    // Ensure tablet menu and backdrop are hidden on page load
    const tabMenu = document.getElementById('tabMenu');
    const tabMenuBackdrop = document.getElementById('tabMenuBackdrop');
    
    if (tabMenu) {
        tabMenu.classList.add('hidden');
        tabMenu.classList.add('-translate-x-full');
        tabMenu.style.display = 'none';
        tabMenu.style.opacity = '0';
        tabMenu.style.visibility = 'hidden';
        tabMenu.style.pointerEvents = 'none';
    }
    if (tabMenuBackdrop) {
        tabMenuBackdrop.classList.add('hidden');
        tabMenuBackdrop.style.display = 'none';
        tabMenuBackdrop.style.opacity = '0';
        tabMenuBackdrop.style.visibility = 'hidden';
        tabMenuBackdrop.style.pointerEvents = 'none';
    }
    
    // Ensure mobile menu is hidden on page load
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
    if (mobileMenu) {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.add('-translate-x-full');
        mobileMenu.style.display = 'none';
        mobileMenu.style.opacity = '0';
        mobileMenu.style.visibility = 'hidden';
        mobileMenu.style.pointerEvents = 'none';
    }
    if (mobileMenuBackdrop) {
        mobileMenuBackdrop.classList.add('hidden');
        mobileMenuBackdrop.style.display = 'none';
        mobileMenuBackdrop.style.opacity = '0';
        mobileMenuBackdrop.style.visibility = 'hidden';
        mobileMenuBackdrop.style.pointerEvents = 'none';
    }
    
    // Ensure body scroll is enabled on page load
    document.body.style.overflow = '';
});

// Toast notifications
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg text-white transform transition-all duration-300 translate-x-full`;
    
    const colors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        warning: 'bg-yellow-500',
        info: 'bg-blue-500'
    };
    
    toast.classList.add(colors[type] || colors.info);
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.remove('translate-x-full');
    }, 100);
    
    setTimeout(() => {
        toast.classList.add('translate-x-full');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Initialize tooltips (if using a tooltip library)
function initTooltips() {
    const tooltipTriggers = document.querySelectorAll('[data-tooltip]');
    tooltipTriggers.forEach(trigger => {
        trigger.addEventListener('mouseenter', function() {
            // Tooltip implementation
        });
    });
}

// Form validation helper
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('border-red-500');
            isValid = false;
        } else {
            input.classList.remove('border-red-500');
        }
    });
    
    return isValid;
}

// Home dropdown toggle
function toggleHomeDropdown() {
    const dropdown = document.getElementById('homeDropdown');
    const arrow = document.getElementById('homeDropdownArrow');
    
    if (dropdown) {
        const isHidden = dropdown.classList.contains('hidden');
        dropdown.classList.toggle('hidden');
        
        // Rotate arrow
        if (arrow) {
            if (isHidden) {
                arrow.style.transform = 'rotate(180deg)';
            } else {
                arrow.style.transform = 'rotate(0deg)';
            }
        }
    }
}

// Account dropdown toggle
function toggleAccountDropdown() {
    const dropdown = document.getElementById('accountDropdown');
    const arrow = document.getElementById('accountDropdownArrow');
    
    if (dropdown) {
        const isHidden = dropdown.classList.contains('hidden');
        dropdown.classList.toggle('hidden');
        
        // Rotate arrow
        if (arrow) {
            if (isHidden) {
                arrow.style.transform = 'rotate(180deg)';
            } else {
                arrow.style.transform = 'rotate(0deg)';
            }
        }
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    const homeDropdown = document.getElementById('homeDropdown');
    const homeDropdownButton = document.getElementById('homeDropdownButton');
    const arrow = document.getElementById('homeDropdownArrow');
    
    if (homeDropdown && homeDropdownButton && 
        !homeDropdown.contains(e.target) && 
        !homeDropdownButton.contains(e.target)) {
        homeDropdown.classList.add('hidden');
        if (arrow) {
            arrow.style.transform = 'rotate(0deg)';
        }
    }
    
    // Close account dropdown when clicking outside
    const accountDropdown = document.getElementById('accountDropdown');
    const accountDropdownButton = document.getElementById('accountDropdownButton');
    const accountArrow = document.getElementById('accountDropdownArrow');
    
    if (accountDropdown && accountDropdownButton && 
        !accountDropdown.contains(e.target) && 
        !accountDropdownButton.contains(e.target)) {
        accountDropdown.classList.add('hidden');
        if (accountArrow) {
            accountArrow.style.transform = 'rotate(0deg)';
        }
    }
});

// Smooth scroll to top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show scroll to top button when scrolled
window.addEventListener('scroll', () => {
    const scrollBtn = document.getElementById('scrollToTop');
    if (scrollBtn) {
        if (window.scrollY > 300) {
            scrollBtn.classList.remove('hidden');
        } else {
            scrollBtn.classList.add('hidden');
        }
    }
});

// Active menu highlighting
function setActiveMenuItem() {
    // Get current page path
    const currentPath = window.location.pathname;
    const basePath = window.BASE_PATH || '/';
    
    // Normalize the current path - remove base path and trailing slashes
    let normalizedPath = currentPath;
    if (basePath !== '/' && normalizedPath.startsWith(basePath)) {
        normalizedPath = normalizedPath.substring(basePath.length);
    }
    // Remove leading/trailing slashes and normalize
    normalizedPath = normalizedPath.replace(/^\/+|\/+$/g, '');
    if (normalizedPath === '' || normalizedPath === 'index.html') {
        normalizedPath = 'index.html';
    }
    
    // Function to normalize href for comparison
    function normalizeHref(href) {
        if (!href) return '';
        // Remove base path if present
        let normalized = href;
        if (basePath !== '/' && normalized.startsWith(basePath)) {
            normalized = normalized.substring(basePath.length);
        }
        // Remove leading slash
        normalized = normalized.replace(/^\/+/, '');
        // Handle index.html
        if (normalized === '' || normalized === 'index.html' || normalized.endsWith('/index.html')) {
            return 'index.html';
        }
        return normalized;
    }
    
    // Function to check if paths match
    function pathsMatch(current, href) {
        const normalizedHref = normalizeHref(href);
        const normalizedCurrent = normalizedPath;
        
        // Exact match
        if (normalizedCurrent === normalizedHref) {
            return true;
        }
        
        // Check if current path starts with href (for sub-pages)
        if (normalizedCurrent.startsWith(normalizedHref + '/')) {
            return true;
        }
        
        // Special case: home pages
        if ((normalizedCurrent === 'index.html' || normalizedCurrent === 'home2.html') && 
            (normalizedHref === 'index.html' || normalizedHref === 'home2.html')) {
            // Only match if exact
            return normalizedCurrent === normalizedHref;
        }
        
        return false;
    }
    
    // Find all navigation links
    const navLinks = document.querySelectorAll('header a[href]');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('javascript:') || 
            href.startsWith('mailto:') || href.startsWith('tel:')) {
            return;
        }
        
        // Check if this link matches the current page
        if (pathsMatch(normalizedPath, href)) {
            // Add active class
            link.classList.add('active-menu-item');
            
            // For desktop navigation links
            if (link.closest('.hidden.lg\\:flex')) {
                link.classList.add('text-purple-600', 'bg-purple-50');
                // Show the underline
                const underline = link.querySelector('span.absolute.bottom-0');
                if (underline) {
                    underline.classList.remove('w-0');
                    underline.classList.add('w-full');
                }
            }
            
            // For tablet menu links
            if (link.closest('#tabMenu')) {
                link.classList.add('bg-purple-50', 'text-purple-600');
            }
            
            // For mobile menu links
            if (link.closest('#mobileMenu')) {
                link.classList.add('bg-purple-50', 'text-purple-600');
            }
            
            // For home dropdown items
            if (link.closest('#homeDropdown')) {
                link.classList.add('bg-purple-50', 'text-purple-600');
            }
        } else {
            // Remove active class if not matching
            link.classList.remove('active-menu-item', 'text-purple-600', 'bg-purple-50');
        }
    });
    
    // Special handling for Home dropdown button - highlight if on index.html or home2.html
    const homeDropdownButton = document.getElementById('homeDropdownButton');
    if (homeDropdownButton && (normalizedPath === 'index.html' || normalizedPath === 'home2.html')) {
        homeDropdownButton.classList.add('text-purple-600', 'bg-purple-50');
    }
}

// Call setActiveMenuItem when DOM is ready and after header is loaded
function initActiveMenu() {
    // Try immediately
    setActiveMenuItem();
    
    // Also try after a short delay to ensure header is loaded
    setTimeout(() => {
        setActiveMenuItem();
    }, 100);
    
    // Try again after a longer delay (for dynamically loaded headers)
    setTimeout(() => {
        setActiveMenuItem();
    }, 500);
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', initActiveMenu);

// Also initialize when header is loaded (for dynamically loaded headers)
const headerObserver = new MutationObserver(() => {
    setActiveMenuItem();
});

// Observe header placeholder for changes
document.addEventListener('DOMContentLoaded', () => {
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        headerObserver.observe(headerPlaceholder, {
            childList: true,
            subtree: true
        });
    }
});
