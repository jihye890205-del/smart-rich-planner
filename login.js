/**
 * Smart Rich Planner - Login & Signup Auth Script
 * Features: Mock database inside LocalStorage, session tracking, theme control.
 */

// 1. Initial State & Theme Configuration
let authState = {
    theme: 'light'
};

document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    setupAuthListeners();
});

// Theme handling
function loadTheme() {
    const savedTheme = localStorage.getItem('srp_theme');
    if (savedTheme) {
        authState.theme = savedTheme;
    }
    document.documentElement.setAttribute('data-theme', authState.theme);
}

// 2. Auth Page Event Listeners
function setupAuthListeners() {
    // Theme Toggle Button
    const themeBtn = document.getElementById('login-theme-toggle-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            authState.theme = authState.theme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', authState.theme);
            localStorage.setItem('srp_theme', authState.theme);
        });
    }

    // Tabs Switch logic
    const tabs = document.querySelectorAll('.auth-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const targetForm = tab.dataset.form;
            
            // Toggle form container visibility
            document.querySelectorAll('.form-container').forEach(form => form.classList.remove('active'));
            if (targetForm === 'signin') {
                document.getElementById('signin-form-box').classList.add('active');
            } else if (targetForm === 'signup') {
                document.getElementById('signup-form-box').classList.add('active');
            }
        });
    });

    // Forgot Password Nav Links
    const gotoForgotBtn = document.getElementById('goto-forgot-btn');
    const backToSigninBtn = document.getElementById('back-to-signin-btn');

    if (gotoForgotBtn) {
        gotoForgotBtn.addEventListener('click', () => {
            document.querySelectorAll('.form-container').forEach(form => form.classList.remove('active'));
            document.getElementById('forgot-form-box').classList.add('active');
        });
    }

    if (backToSigninBtn) {
        backToSigninBtn.addEventListener('click', () => {
            document.querySelectorAll('.form-container').forEach(form => form.classList.remove('active'));
            document.getElementById('signin-form-box').classList.add('active');
        });
    }

    // Sign Up Submission
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('signup-name').value.trim();
            const email = document.getElementById('signup-email').value.trim();
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('signup-password-confirm').value;

            if (password.length < 8) {
                alert('비밀번호는 최소 8자 이상이어야 합니다.');
                return;
            }

            if (password !== confirmPassword) {
                alert('비밀번호 확인이 서로 일치하지 않습니다. 다시 입력해 주세요.');
                return;
            }

            // Get users db
            let users = [];
            const savedUsers = localStorage.getItem('srp_users');
            if (savedUsers) {
                users = JSON.parse(savedUsers);
            }

            // Check if user already exists
            const userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
            if (userExists || email.toLowerCase() === 'admin@rich.com') {
                alert('이미 가입된 이메일 주소입니다. 다른 이메일을 사용하거나 로그인해 주세요.');
                return;
            }

            // Save user
            users.push({ name, email, password });
            localStorage.setItem('srp_users', JSON.stringify(users));

            alert('회원가입이 완료되었습니다! 🎉 로그인 탭에서 로그인해 주세요.');
            
            // Switch to signin tab
            document.querySelector('.auth-tab[data-form="signin"]').click();
            signupForm.reset();
        });
    }

    // Sign In Submission
    const signinForm = document.getElementById('signin-form');
    if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('signin-email').value.trim().toLowerCase();
            const password = document.getElementById('signin-password').value;

            // Load users
            let users = [];
            const savedUsers = localStorage.getItem('srp_users');
            if (savedUsers) {
                users = JSON.parse(savedUsers);
            }

            // Check Admin account
            let targetUser = null;
            if (email === 'admin@rich.com' && password === 'rich1234') {
                targetUser = { name: '관리자', email: 'admin@rich.com' };
            } else {
                targetUser = users.find(u => u.email.toLowerCase() === email && u.password === password);
            }

            if (!targetUser) {
                alert('이메일 주소 또는 비밀번호가 일치하지 않습니다. 다시 확인해 주세요.');
                return;
            }

            // Set Session storage
            sessionStorage.setItem('srp_session', JSON.stringify({
                name: targetUser.name,
                email: targetUser.email,
                loginTime: Date.now()
            }));

            // Handle Remember Me (optional mock logic)
            const rememberMe = document.getElementById('remember-me-check').checked;
            if (rememberMe) {
                localStorage.setItem('srp_remember_user', targetUser.email);
            } else {
                localStorage.removeItem('srp_remember_user');
            }

            alert(`${targetUser.name}님, 환영합니다! 스마트 플래너 대시보드로 이동합니다.`);
            window.location.href = 'index.html';
        });
    }

    // Forgot Password Submission
    const forgotForm = document.getElementById('forgot-form');
    if (forgotForm) {
        forgotForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('forgot-email').value.trim();
            
            // Mock recovery dispatch
            alert(`${email} 주소로 임시 비밀번호를 발송했습니다. 메일함을 확인해 주세요!\n(가상 테스트 임시 비밀번호: rich9999)`);
            
            // Insert mock user password swap to DB for testing
            let users = [];
            const savedUsers = localStorage.getItem('srp_users');
            if (savedUsers) {
                users = JSON.parse(savedUsers);
            }
            const idx = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
            if (idx !== -1) {
                users[idx].password = 'rich9999';
                localStorage.setItem('srp_users', JSON.stringify(users));
            }

            forgotForm.reset();
            document.getElementById('back-to-signin-btn').click();
        });
    }
}
