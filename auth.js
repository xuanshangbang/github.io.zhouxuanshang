const Auth = {
    init() {
        this.currentUser = null;
        this.bindAuthEvents();
        this.checkLoginStatus();
    },
    
    bindAuthEvents() {
        // 绑定登录/注册模态框相关事件
        document.getElementById('user-menu-btn').addEventListener('click', (e) => {
            if (!this.currentUser) {
                e.stopPropagation();
                UI.showModal('auth-modal');
            }
        });
        
        // 绑定登录/注册标签切换
        document.getElementById('login-tab').addEventListener('click', () => {
            this.switchAuthForm('login');
        });
        
        document.getElementById('register-tab').addEventListener('click', () => {
            this.switchAuthForm('register');
        });
        
        // 绑定表单提交事件
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.login();
        });
        
        document.getElementById('register-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.register();
        });
        
        // 绑定退出登录事件
        document.getElementById('user-menu-logout').addEventListener('click', () => {
            this.logout();
        });
        
        // 点击页面其他地方关闭下拉菜单
        document.addEventListener('click', () => {
            UI.hideUserMenu();
        });
    },
    
    switchAuthForm(type) {
        // 切换登录/注册表单
        document.getElementById('login-tab').classList.toggle('active', type === 'login');
        document.getElementById('register-tab').classList.toggle('active', type === 'register');
        document.getElementById('login-form').classList.toggle('active', type === 'login');
        document.getElementById('register-form').classList.toggle('active', type === 'register');
        
        // 清除错误信息
        this.clearAuthErrors();
    },
    
    login() {
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        const errorElement = document.getElementById('login-error');
        
        // 简单验证
        if (!username || !password) {
            errorElement.textContent = '请输入用户名和密码';
            return;
        }
        
        // 调用数据层验证
        const user = Data.validateUser(username, password);
        if (user) {
            this.currentUser = user;
            this.updateUIAfterLogin();
            UI.hideModal('auth-modal');
            this.clearAuthForm('login');
        } else {
            errorElement.textContent = '用户名或密码错误';
        }
    },
    
    register() {
        const username = document.getElementById('register-username').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm-password').value;
        const errorElement = document.getElementById('register-error');
        
        // 简单验证
        if (!username || !password || !confirmPassword) {
            errorElement.textContent = '请填写所有字段';
            return;
        }
        
        if (password !== confirmPassword) {
            errorElement.textContent = '两次密码不一致';
            return;
        }
        
        if (password.length < 6) {
            errorElement.textContent = '密码长度至少6位';
            return;
        }
        
        // 检查用户名是否已存在
        if (Data.checkUsernameExists(username)) {
            errorElement.textContent = '用户名已存在';
            return;
        }
        
        // 创建新用户
        const newUser = Data.createUser(username, password);
        if (newUser) {
            this.currentUser = newUser;
            this.updateUIAfterLogin();
            UI.hideModal('auth-modal');
            this.clearAuthForm('register');
            
            // 显示注册成功消息
            UI.showSuccessMessage('注册成功，欢迎加入！');
        }
    },
    
    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateUIAfterLogout();
        UI.hideUserMenu();
    },
    
    updateUIAfterLogin() {
        // 更新用户名显示
        document.getElementById('username-display').textContent = this.currentUser.username;
        
        // 保存登录状态
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        
        // 显示用户菜单
        UI.showUserMenu();
    },
    
    updateUIAfterLogout() {
        // 恢复登录/注册显示
        document.getElementById('username-display').textContent = '登录/注册';
    },
    
    checkLoginStatus() {
        // 检查本地存储中的登录状态
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUIAfterLogin();
        }
    },
    
    clearAuthForm(type) {
        if (type === 'login') {
            document.getElementById('login-username').value = '';
            document.getElementById('login-password').value = '';
        } else {
            document.getElementById('register-username').value = '';
            document.getElementById('register-password').value = '';
            document.getElementById('register-confirm-password').value = '';
        }
        this.clearAuthErrors();
    },
    
    clearAuthErrors() {
        document.getElementById('login-error').textContent = '';
        document.getElementById('register-error').textContent = '';
    },
    
    isLoggedIn() {
        return !!this.currentUser;
    },
    
    getCurrentUser() {
        return this.currentUser;
    }
};