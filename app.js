// 应用初始化
document.addEventListener('DOMContentLoaded', function() {
    // 初始化各模块
    Auth.init();
    Router.init();
    UI.init();
    Tasks.init();
    Data.init();
    
    // 加载初始任务列表
    Tasks.loadTasks();
    
    // 绑定全局事件
    document.getElementById('user-menu-btn').addEventListener('click', UI.toggleUserMenu);
    document.getElementById('mobile-menu-btn').addEventListener('click', UI.openMobileMenu);
    document.getElementById('mobile-menu-close').addEventListener('click', UI.closeMobileMenu);
    document.getElementById('load-more-tasks').addEventListener('click', Tasks.loadMoreTasks);
    document.getElementById('task-sort').addEventListener('change', Tasks.sortTasks);
    
    // 绑定任务筛选按钮事件
    document.querySelectorAll('.task-filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            Tasks.filterTasks(this.dataset.filter);
            UI.updateActiveFilterBtn(this);
        });
    });
    
    // 绑定发布任务表单提交事件
    document.getElementById('publish-task-form').addEventListener('submit', function(e) {
        e.preventDefault();
        Tasks.publishTask();
    });
});