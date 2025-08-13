// tuichu.js - 处理登录、退出登录和切换账号功能

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const userMenuBtn = document.getElementById('user-menu-btn');
    const userMenuDropdown = document.getElementById('user-menu-dropdown');
    const logoutBtn = document.getElementById('user-menu-logout');
    const usernameDisplay = document.getElementById('username-display');
    const authModal = createAuthModal(); // 创建登录/注册模态框
    
    // 用户菜单切换显示/隐藏
    userMenuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        userMenuDropdown.classList.toggle('hidden');
    });
    
    // 点击页面其他地方关闭用户菜单
    document.addEventListener('click', function() {
        userMenuDropdown.classList.add('hidden');
    });
    
    // 阻止菜单内部点击事件冒泡
    userMenuDropdown.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    // 退出登录功能
    logoutBtn.addEventListener('click', function() {
        if (confirm('确定要退出登录吗？')) {
            // 清除本地存储的用户信息
            localStorage.removeItem('currentUser');
            
            // 更新UI显示
            updateUserInterface();
            
            // 关闭下拉菜单
            userMenuDropdown.classList.add('hidden');
            
            // 显示提示信息
            showAlert('已成功退出登录');
        }
    });
    
    // 检查用户是否已登录
    function checkLoginStatus() {
        const currentUser = localStorage.getItem('currentUser');
        return currentUser ? JSON.parse(currentUser) : null;
    }
    
    // 更新用户界面
    function updateUserInterface() {
        const user = checkLoginStatus();
        if (user) {
            // 用户已登录
            usernameDisplay.textContent = user.username;
            // 显示需要登录才能看到的选项
            document.querySelectorAll('.nav-link, .mobile-link').forEach(link => {
                link.style.display = 'block';
            });
        } else {
            // 用户未登录
            usernameDisplay.textContent = '登录/注册';
            // 点击用户名时显示登录模态框
            userMenuBtn.addEventListener('click', openAuthModal);
            // 隐藏需要登录才能看到的选项
            const protectedLinks = ['nav-publish', 'nav-finance', 'nav-promote', 'nav-vip', 'nav-agent', 'nav-admin',
                                   'mobile-nav-publish', 'mobile-nav-finance', 'mobile-nav-promote', 'mobile-nav-vip', 
                                   'mobile-nav-agent', 'mobile-nav-admin'];
            protectedLinks.forEach(id => {
                const link = document.getElementById(id);
                if (link) link.style.display = 'none';
            });
            // 隐藏下拉菜单中的选项
            const dropdownItems = ['user-menu-profile', 'user-menu-finance', 'user-menu-tasks', 'user-menu-vip', 'user-menu-reset'];
            dropdownItems.forEach(id => {
                const item = document.getElementById(id);
                if (item) item.style.display = 'none';
            });
        }
    }
    
    // 创建登录/注册模态框
    function createAuthModal() {
        // 检查模态框是否已存在
        let modal = document.getElementById('auth-modal');
        if (modal) return modal;
        
        // 创建模态框元素
        modal = document.createElement('div');
        modal.id = 'auth-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>账号管理</h2>
                    <button class="modal-close" id="auth-modal-close">&times;</button>
                </div>
                <div class="auth-tabs">
                    <button class="auth-tab active" data-tab="login">登录</button>
                    <button class="auth-tab" data-tab="register">注册</button>
                </div>
                <div class="auth-forms">
                    <!-- 登录表单 -->
                    <form class="auth-form active" id="login-form">
                        <div class="form-group">
                            <label class="form-label" for="login-username">用户名</label>
                            <input type="text" id="login-username" class="form-input" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="login-password">密码</label>
                            <input type="password" id="login-password" class="form-input" required>
                        </div>
                        <div class="form-error" id="login-error"></div>
                        <button type="submit" class="btn btn-primary w-full">登录</button>
                    </form>
                    
                    <!-- 注册表单 -->
                    <form class="auth-form" id="register-form">
                        <div class="form-group">
                            <label class="form-label" for="register-username">用户名</label>
                            <input type="text" id="register-username" class="form-input" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="register-password">密码</label>
                            <input type="password" id="register-password" class="form-input" minlength="6" required>
                            <div class="form-hint">至少6个字符</div>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="register-confirm">确认密码</label>
                            <input type="password" id="register-confirm" class="form-input" required>
                        </div>
                        <div class="form-error" id="register-error"></div>
                        <button type="submit" class="btn btn-primary w-full">注册</button>
                    </form>
                </div>
            </div>
        `;
        
        // 添加到页面
        document.body.appendChild(modal);
        
        // 获取模态框元素
        const closeBtn = document.getElementById('auth-modal-close');
        const tabs = document.querySelectorAll('.auth-tab');
        const forms = document.querySelectorAll('.auth-form');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        
        // 关闭模态框
        closeBtn.addEventListener('click', closeAuthModal);
        
        // 点击模态框外部关闭
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeAuthModal();
            }
        });
        
        // 切换登录/注册标签
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // 移除所有active类
                tabs.forEach(t => t.classList.remove('active'));
                forms.forEach(f => f.classList.remove('active'));
                
                // 给当前点击的标签添加active类
                this.classList.add('active');
                const tabId = this.getAttribute('data-tab');
                document.getElementById(`${tabId}-form`).classList.add('active');
                
                // 清空错误信息
                document.getElementById('login-error').textContent = '';
                document.getElementById('register-error').textContent = '';
            });
        });
        
        // 登录表单提交
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('login-username').value;
            const password = document.getElementById('login-password').value;
            const errorElement = document.getElementById('login-error');
            
            // 获取存储的用户
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.username === username && u.password === password);
            
            if (user) {
                // 登录成功
                localStorage.setItem('currentUser', JSON.stringify(user));
                updateUserInterface();
                closeAuthModal();
                showAlert(`欢迎回来，${username}！`);
                // 重置表单
                loginForm.reset();
            } else {
                // 登录失败
                errorElement.textContent = '用户名或密码错误';
            }
        });
        
        // 注册表单提交
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('register-username').value;
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm').value;
            const errorElement = document.getElementById('register-error');
            
            // 验证
            if (password !== confirmPassword) {
                errorElement.textContent = '两次输入的密码不一致';
                return;
            }
            
            // 检查用户名是否已存在
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            if (users.some(u => u.username === username)) {
                errorElement.textContent = '用户名已存在';
                return;
            }
            
            // 注册成功
            const newUser = {
                username,
                password,
                balance: 50, // 新用户赠送50元
                vip: false,
                joinDate: new Date().toISOString()
            };
            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('currentUser', JSON.stringify(newUser));
            
            updateUserInterface();
            closeAuthModal();
            showAlert(`注册成功，欢迎您，${username}！`);
            // 重置表单
            registerForm.reset();
        });
        
        return modal;
    }
    
    // 打开登录/注册模态框
    function openAuthModal() {
        const user = checkLoginStatus();
        // 如果已登录，显示切换账号提示
        if (user) {
            if (confirm('您已登录，是否要切换账号？')) {
                localStorage.removeItem('currentUser');
                updateUserInterface();
                document.getElementById('auth-modal').classList.add('show');
            }
        } else {
            // 未登录，直接显示登录框
            document.getElementById('auth-modal').classList.add('show');
        }
    }
    
    // 关闭登录/注册模态框
    function closeAuthModal() {
        document.getElementById('auth-modal').classList.remove('show');
        // 清空错误信息
        document.getElementById('login-error').textContent = '';
        document.getElementById('register-error').textContent = '';
    }
    
    // 显示提示信息
    function showAlert(message) {
        // 检查提示元素是否已存在
        let alertElement = document.querySelector('.data-alert');
        if (!alertElement) {
            alertElement = document.createElement('div');
            alertElement.className = 'data-alert';
            document.body.appendChild(alertElement);
        }
        
        // 设置提示内容并显示
        alertElement.textContent = message;
        alertElement.classList.add('show');
        
        // 3秒后隐藏
        setTimeout(() => {
            alertElement.classList.remove('show');
        }, 3000);
    }
    
    // 初始化用户界面
    updateUserInterface();
    
    // 为用户名显示元素添加点击事件（未登录时）
    usernameDisplay.addEventListener('click', function(e) {
        if (!checkLoginStatus()) {
            e.stopPropagation();
            openAuthModal();
        }
    });
});