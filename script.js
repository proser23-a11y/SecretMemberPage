// Shared JavaScript for Secret Member Portal

// Array to store users
let users = [
    { username: 'admin', password: '123' }
];

// Initialize users immediately when script loads
function initializeUsers() {
    // Always set default users to ensure consistency
    const defaultUsers = {
        'admin': { password: '123', email: 'admin@example.com' },
        'user': { password: 'user123', email: 'user@example.com' }
    };
    localStorage.setItem('users', JSON.stringify(defaultUsers));
    console.log('Users initialized:', defaultUsers);
}

// Call initializeUsers immediately when script loads
initializeUsers();

// Theme management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme);
}

function updateThemeButton(theme) {
    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
        toggleBtn.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
}

// Switch between pages
function switchPage(pageType) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    const pageElement = document.getElementById(pageType + 'Page');
    if (pageElement) {
        pageElement.classList.add('active');
    }
    
    // Clear error messages
    const loginError = document.getElementById('loginError');
    const signupError = document.getElementById('signupError');
    const signupSuccess = document.getElementById('signupSuccess');
    
    if (loginError) loginError.style.display = 'none';
    if (signupError) signupError.style.display = 'none';
    if (signupSuccess) signupSuccess.style.display = 'none';
}

// Show error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Show success message
function showSuccess(message) {
    const successElement = document.getElementById('signupSuccess');
    if (successElement) {
        successElement.textContent = message;
        successElement.style.display = 'block';
    }
}

// Logout handler
function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('loggedIn');
    window.location.href = 'index.html';
}

// Check login status
function checkLoginStatus() {
    const loggedIn = localStorage.getItem('loggedIn');
    const currentUser = localStorage.getItem('currentUser');
    
    if (!loggedIn || !currentUser) {
        return false;
    }
    return true;
}

// Get current logged-in user
function getCurrentUser() {
    return localStorage.getItem('currentUser');
}

// Login handler
function handleLogin(username, password) {
    const users = JSON.parse(localStorage.getItem('users'));
    
    if (users[username] && users[username].password === password) {
        // Successful login
        localStorage.setItem('currentUser', username);
        localStorage.setItem('loggedIn', 'true');
        return { success: true, message: 'Login successful!' };
    } else {
        return { success: false, message: '❌ Invalid username or password' };
    }
}

// Sign-up handler
function handleSignup(username, email, password, confirmPassword) {
    // Validation
    if (password !== confirmPassword) {
        return { success: false, message: '❌ Passwords do not match' };
    }

    const users = JSON.parse(localStorage.getItem('users'));
    
    if (users[username]) {
        return { success: false, message: '❌ Username already exists' };
    }

    // Create new account
    users[username] = { password: password, email: email };
    localStorage.setItem('users', JSON.stringify(users));
    
    return { success: true, message: '✅ Account created successfully! You can now login.' };
}
