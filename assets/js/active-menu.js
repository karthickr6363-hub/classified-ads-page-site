// Active menu highlighting functionality
(function() {
    'use strict';
    
    function setActiveMenuItem() {
        // Get current page path
        const currentPath = window.location.pathname;
        const basePath = window.BASE_PATH || '/';
        
        // Normalize the current path
        let normalizedPath = currentPath;
        
        // Remove base path if present
        if (basePath !== '/' && normalizedPath.startsWith(basePath)) {
            normalizedPath = normalizedPath.substring(basePath.length);
        }
        
        // Remove leading/trailing slashes
        normalizedPath = normalizedPath.replace(/^\/+|\/+$/g, '');
        
        // Handle root/index page
        if (normalizedPath === '' || normalizedPath === 'index.html' || normalizedPath.endsWith('/index.html')) {
            normalizedPath = 'index.html';
        }
        
        // Function to normalize href for comparison
        function normalizeHref(href) {
            if (!href) return null;
            
            // Skip external links, anchors, and special protocols
            if (href.startsWith('http://') || href.startsWith('https://') || 
                href.startsWith('#') || href.startsWith('javascript:') || 
                href.startsWith('mailto:') || href.startsWith('tel:')) {
                return null;
            }
            
            let normalized = href;
            
            // Remove base path if present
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
            if (normalizedHref === null) return false;
            
            // Exact match
            if (current === normalizedHref) {
                return true;
            }
            
            // Special case: home pages - only exact match
            if ((current === 'index.html' || current === 'home2.html') && 
                (normalizedHref === 'index.html' || normalizedHref === 'home2.html')) {
                return current === normalizedHref;
            }
            
            // For categories page, match any page in ads directory (listing, detail, etc.)
            if (normalizedHref === 'pages/ads/categories.html' && current.startsWith('pages/ads/')) {
                return true;
            }
            
            // For other pages, check if current path starts with href (for sub-pages)
            // But only if href is a directory-like path
            if (normalizedHref.includes('/') && current.startsWith(normalizedHref + '/')) {
                return true;
            }
            
            return false;
        }
        
        // Find header element
        const header = document.querySelector('header');
        if (!header) {
            // Header not loaded yet, try again later
            return;
        }
        
        // Find all navigation links
        const navLinks = header.querySelectorAll('a[href]');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (!href) return;
            
            // Check if this link matches the current page
            if (pathsMatch(normalizedPath, href)) {
                // Add active class and styling
                link.classList.add('active-menu-item');
                
                // For desktop navigation links (centered nav)
                const desktopNav = link.closest('div.hidden.lg\\:flex');
                if (desktopNav) {
                    link.classList.add('text-purple-600', 'bg-purple-50');
                    // Show the underline span if it exists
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
                // Remove active styling if not matching
                link.classList.remove('active-menu-item', 'text-purple-600', 'bg-purple-50');
                // Reset underline
                const underline = link.querySelector('span.absolute.bottom-0');
                if (underline) {
                    underline.classList.remove('w-full');
                    underline.classList.add('w-0');
                }
            }
        });
        
        // Special handling for Home dropdown button - highlight if on any home page
        const homeDropdownButton = document.getElementById('homeDropdownButton');
        if (homeDropdownButton) {
            if (normalizedPath === 'index.html' || normalizedPath === 'home2.html') {
                homeDropdownButton.classList.add('text-purple-600', 'bg-purple-50');
            } else {
                homeDropdownButton.classList.remove('text-purple-600', 'bg-purple-50');
            }
        }
    }
    
    // Initialize active menu highlighting
    function initActiveMenu() {
        // Try immediately
        setActiveMenuItem();
        
        // Also try after delays to ensure header is loaded
        setTimeout(setActiveMenuItem, 100);
        setTimeout(setActiveMenuItem, 500);
        setTimeout(setActiveMenuItem, 1000);
    }
    
    // Initialize on DOMContentLoaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initActiveMenu);
    } else {
        initActiveMenu();
    }
    
    // Also observe header placeholder for dynamically loaded headers
    let headerObserver = null;
    document.addEventListener('DOMContentLoaded', () => {
        const headerPlaceholder = document.getElementById('header-placeholder');
        if (headerPlaceholder) {
            headerObserver = new MutationObserver(() => {
                setActiveMenuItem();
            });
            headerObserver.observe(headerPlaceholder, {
                childList: true,
                subtree: true
            });
        }
        
        // Also observe the header directly if it exists
        const header = document.querySelector('header');
        if (header && !headerPlaceholder) {
            headerObserver = new MutationObserver(() => {
                setActiveMenuItem();
            });
            headerObserver.observe(header, {
                childList: true,
                subtree: true
            });
        }
    });
    
    // Make function available globally for manual calls
    window.setActiveMenuItem = setActiveMenuItem;
})();
