const Router = {
    init() {
        // 绑定导航链接事件
        this.bindNavLinks();
    },
    
    bindNavLinks() {
        // 桌面端导航
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pageId = this.getPageIdFromLink(link.id);
                this.navigateTo(pageId);
                UI.updateActiveNavLink(link);
            });
        });
        
        // 移动端导航
        document.querySelectorAll('.mobile-links .nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pageId = this.getPageIdFromLink(link.id);
                this.navigateTo(pageId);
                UI.updateActiveMobileNavLink(link);
                UI.closeMobileMenu();
            });
        });
    },
    
    getPageIdFromLink(linkId) {
        // 从链接ID提取页面ID (如 "nav-tasks" -> "tasks-page")
        return linkId.replace('nav-', '').replace('mobile-nav-', '') + '-page';
    },
    
    navigateTo(pageId) {
        // 隐藏所有页面
        document.querySelectorAll('main > div').forEach(page => {
            page.classList.add('hidden');
        });
        
        // 显示目标页面
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.remove('hidden');
        }
    }
};