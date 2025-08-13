const UI = {
    init() {
        // 初始化UI组件
        this.initModals();
    },
    
    initModals() {
        // 初始化所有模态框的关闭按钮
        document.querySelectorAll('.modal-close, .modal .btn-secondary').forEach(btn => {
            btn.addEventListener('click', function() {
                const modal = this.closest('.modal');
                if (modal) {
                    UI.hideModal(modal.id);
                }
            });
        });
        
        // 点击模态框外部关闭
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    UI.hideModal(this.id);
                }
            });
        });
    },
    
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('show');
            // 防止页面滚动
            document.body.style.overflow = 'hidden';
        }
    },
    
    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
            // 恢复页面滚动
            document.body.style.overflow = '';
        }
    },
    
    toggleUserMenu() {
        const dropdown = document.getElementById('user-menu-dropdown');
        dropdown.classList.toggle('hidden');
    },
    
    showUserMenu() {
        const dropdown = document.getElementById('user-menu-dropdown');
        dropdown.classList.remove('hidden');
    },
    
    hideUserMenu() {
        const dropdown = document.getElementById('user-menu-dropdown');
        dropdown.classList.add('hidden');
    },
    
    openMobileMenu() {
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('show');
        // 防止页面滚动
        document.body.style.overflow = 'hidden';
    },
    
    closeMobileMenu() {
        const mobileMenu = document.getElementById('mobile-menu');
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('show');
        // 恢复页面滚动
        document.body.style.overflow = '';
    },
    
    updateActiveNavLink(activeLink) {
        // 移除所有激活状态
        document.querySelectorAll('.nav-links .nav-link').forEach(link => {
            link.classList.remove('active');
        });
        // 设置当前激活状态
        activeLink.classList.add('active');
    },
    
    updateActiveMobileNavLink(activeLink) {
        // 移除所有激活状态
        document.querySelectorAll('.mobile-links .nav-link').forEach(link => {
            link.classList.remove('active');
        });
        // 设置当前激活状态
        activeLink.classList.add('active');
    },
    
    updateActiveFilterBtn(activeBtn) {
        // 移除所有按钮的激活状态
        document.querySelectorAll('.task-filter-btn').forEach(btn => {
            btn.classList.remove('bg-primary', 'text-white');
            btn.classList.add('bg-gray-100', 'text-gray-700');
        });
        // 设置当前按钮的激活状态
        activeBtn.classList.remove('bg-gray-100', 'text-gray-700');
        activeBtn.classList.add('bg-primary', 'text-white');
    },
    
    showAlert(message) {
        // 创建提示元素
        let alertElement = document.querySelector('.data-alert');
        if (!alertElement) {
            alertElement = document.createElement('div');
            alertElement.className = 'data-alert';
            document.body.appendChild(alertElement);
        }
        
        alertElement.textContent = message;
        alertElement.classList.add('show');
        
        // 3秒后自动隐藏
        setTimeout(() => {
            alertElement.classList.remove('show');
        }, 3000);
    },
    
    showSuccessMessage(message) {
        // 创建成功消息元素
        let successElement = document.createElement('div');
        successElement.className = 'success-message';
        successElement.textContent = message;
        
        // 添加到主内容区顶部
        const mainContent = document.querySelector('main');
        mainContent.insertBefore(successElement, mainContent.firstChild);
        
        // 3秒后自动移除
        setTimeout(() => {
            successElement.remove();
        }, 3000);
    }
};