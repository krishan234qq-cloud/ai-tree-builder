// Initialization and Local Storage
const DEFAULT_COLOR = '#0e639c';
let currentColor = localStorage.getItem('themeColor') || DEFAULT_COLOR;
let isLightMode = localStorage.getItem('lightMode') === 'true';

document.documentElement.style.setProperty('--primary-color', currentColor);
document.getElementById('colorPicker').value = currentColor;

if (isLightMode) {
    document.body.classList.add('light-mode');
    document.getElementById('themeToggle').checked = true;
}

// Navigation Logic
const navItems = document.querySelectorAll('.nav-item[data-target]');
const views = document.querySelectorAll('.main-content');

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        views.forEach(view => view.style.display = 'none');
        document.getElementById(item.getAttribute('data-target')).style.display = 'flex';
    });
});

// Settings Logic
document.getElementById('themeToggle').addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.classList.add('light-mode');
        localStorage.setItem('lightMode', 'true');
    } else {
        document.body.classList.remove('light-mode');
        localStorage.setItem('lightMode', 'false');
    }
});

document.getElementById('colorPicker').addEventListener('input', (e) => {
    const newColor = e.target.value;
    document.documentElement.style.setProperty('--primary-color', newColor);
    localStorage.setItem('themeColor', newColor);
});

document.getElementById('resetColorBtn').addEventListener('click', () => {
    document.documentElement.style.setProperty('--primary-color', DEFAULT_COLOR);
    document.getElementById('colorPicker').value = DEFAULT_COLOR;
    localStorage.setItem('themeColor', DEFAULT_COLOR);
});

// Toast Logic
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Fixed outline SVGs
    const successSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    const errorSvg = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f44336" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
    
    const icon = type === 'success' ? successSvg : errorSvg;
    toast.innerHTML = `${icon} <span>${message}</span>`;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Browse Button Logic
document.getElementById('browseBtn').addEventListener('click', async () => {
    const btn = document.getElementById('browseBtn');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = 'Opening...';
    btn.disabled = true;

    try {
        const result = await window.electronAPI.openFolder();
        
        if (result.path) {
            document.getElementById('destinationInput').value = result.path;
        }
    } catch (error) {
        showToast('Error opening file browser.', 'error');
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
});

// Build Logic
document.getElementById('buildBtn').addEventListener('click', async () => {
    const tree = document.getElementById('treeInput').value;
    const destination = document.getElementById('destinationInput').value;
    const btn = document.getElementById('buildBtn');

    if (!tree.trim() || !destination.trim()) {
        showToast('Please provide both structure and destination path.', 'error');
        return;
    }

    const originalText = btn.innerHTML;
    
    // Fixed outline spinner
    btn.innerHTML = `<svg class="local-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg> Building...`;
    btn.disabled = true;

    try {
        const result = await window.electronAPI.buildTree({ tree, destination });

        if (result.success) {
            showToast('Project structure built successfully!', 'success');
        } else {
            showToast(result.error || 'Failed to build project.', 'error');
        }
    } catch (error) {
        showToast('Application error. Could not build tree.', 'error');
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
});