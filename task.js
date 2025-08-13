const Tasks = {
    currentFilter: 'all',
    currentSort: 'latest',
    loadedTasks: 0,
    tasksPerPage: 5,
    
    init() {
        // 初始化任务相关功能
    },
    
    loadTasks() {
        // 从数据层获取任务
        const allTasks = Data.getTasks();
        const filteredTasks = this.filterAndSortTasks(allTasks);
        
        // 渲染任务列表
        this.renderTasks(filteredTasks.slice(0, this.tasksPerPage));
        this.loadedTasks = this.tasksPerPage;
    },
    
    loadMoreTasks() {
        const allTasks = Data.getTasks();
        const filteredTasks = this.filterAndSortTasks(allTasks);
        
        // 计算还需要加载的任务
        const remainingTasks = filteredTasks.slice(this.loadedTasks, this.loadedTasks + this.tasksPerPage);
        
        if (remainingTasks.length > 0) {
            this.renderTasks(remainingTasks, true);
            this.loadedTasks += this.tasksPerPage;
        } else {
            // 没有更多任务
            UI.showAlert('没有更多任务了');
        }
    },
    
    filterTasks(filter) {
        this.currentFilter = filter;
        this.loadedTasks = 0;
        this.loadTasks();
    },
    
    sortTasks() {
        this.currentSort = document.getElementById('task-sort').value;
        this.loadedTasks = 0;
        this.loadTasks();
    },
    
    filterAndSortTasks(tasks) {
        // 过滤任务
        let filtered = tasks;
        if (this.currentFilter !== 'all') {
            filtered = tasks.filter(task => task.type === this.currentFilter);
        }
        
        // 排序任务
        switch (this.currentSort) {
            case 'latest':
                return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            case 'highestReward':
                return filtered.sort((a, b) => b.reward - a.reward);
            case 'closestDeadline':
                return filtered.sort((a, b) => a.deadline - b.deadline);
            default:
                return filtered;
        }
    },
    
    renderTasks(tasks, append = false) {
        const container = document.getElementById('tasks-container');
        
        // 如果不是追加模式，清空容器
        if (!append) {
            container.innerHTML = '';
        }
        
        // 如果没有任务
        if (tasks.length === 0 && !append) {
            container.innerHTML = '<div class="text-center py-10">暂无任务，请稍后再来查看</div>';
            return;
        }
        
        // 渲染每个任务
        tasks.forEach(task => {
            const taskCard = document.createElement('div');
            taskCard.className = 'task-card';
            taskCard.dataset.id = task.id;
            
            // 格式化日期
            const formattedDate = new Date(task.createdAt).toLocaleDateString();
            
            taskCard.innerHTML = `
                <div class="task-header">
                    <span class="task-type ${task.type}">${this.getTaskTypeName(task.type)}</span>
                    <span class="task-reward">￥${task.reward}</span>
                </div>
                <div class="task-title">${task.title}</div>
                <div class="text-sm text-gray-600 mb-3 line-clamp-2">${task.description.substring(0, 100)}${task.description.length > 100 ? '...' : ''}</div>
                <div class="task-meta">
                    <div class="task-meta-item">
                        <i class="fa fa-clock-o"></i>
                        <span>${formattedDate}</span>
                    </div>
                    <div class="task-meta-item">
                        <i class="fa fa-flag-o"></i>
                        <span>剩余${task.deadline}天</span>
                    </div>
                    <div class="task-meta-item">
                        <i class="fa fa-signal"></i>
                        <span>${this.getDifficultyName(task.difficulty)}</span>
                    </div>
                </div>
                <div class="flex justify-between items-center mt-3">
                    <span class="text-gray-500 text-sm">发布者: ${task.publisher}</span>
                    <button class="btn btn-primary btn-sm view-task-btn" data-id="${task.id}">查看详情</button>
                </div>
            `;
            
            container.appendChild(taskCard);
            
            // 绑定查看详情事件
            taskCard.querySelector('.view-task-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                this.viewTaskDetails(task.id);
            });
        });
    },
    
    getTaskTypeName(type) {
        const types = {
            'programming': '编程开发',
            'design': '设计创意',
            'writing': '文案写作',
            'data': '数据收集',
            'research': '调研分析'
        };
        return types[type] || type;
    },
    
    getDifficultyName(difficulty) {
        const difficulties = {
            'easy': '简单',
            'medium': '中等',
            'hard': '困难'
        };
        return difficulties[difficulty] || difficulty;
    },
    
    viewTaskDetails(taskId) {
        // 这里可以实现查看任务详情的逻辑
        const task = Data.getTaskById(taskId);
        if (task) {
            // 简单处理，实际项目中应该跳转到详情页
            alert(`查看任务: ${task.title}\n报酬: ￥${task.reward}\n截止日期: ${task.deadline}天`);
        }
    },
    
    publishTask() {
        // 检查用户是否登录
        if (!Auth.isLoggedIn()) {
            UI.showModal('auth-modal');
            Auth.switchAuthForm('login');
            UI.showAlert('请先登录才能发布任务');
            return;
        }
        
        // 获取表单数据
        const title = document.getElementById('task-title').value;
        const type = document.getElementById('task-type').value;
        const difficulty = document.getElementById('task-difficulty').value;
        const reward = parseInt(document.getElementById('task-reward').value);
        const deadline = parseInt(document.getElementById('task-deadline').value);
        
        // 简单验证
        let isValid = true;
        
        if (!title) {
            document.getElementById('error-title').textContent = '请输入任务标题';
            isValid = false;
        } else {
            document.getElementById('error-title').textContent = '';
        }
        
        if (!type) {
            document.getElementById('error-type').textContent = '请选择任务类型';
            isValid = false;
        } else {
            document.getElementById('error-type').textContent = '';
        }
        
        if (!difficulty) {
            document.getElementById('error-difficulty').textContent = '请选择任务难度';
            isValid = false;
        } else {
            document.getElementById('error-difficulty').textContent = '';
        }
        
        if (!reward || reward < 10) {
            document.getElementById('error-reward').textContent = '报酬不能低于10元';
            isValid = false;
        } else {
            document.getElementById('error-reward').textContent = '';
        }
        
        if (!deadline || deadline < 1 || deadline > 30) {
            document.getElementById('error-deadline').textContent = '截止时间必须在1-30天之间';
            isValid = false;
        } else {
            document.getElementById('error-deadline').textContent = '';
        }
        
        if (!isValid) return;
        
        // 创建任务对象
        const newTask = {
            id: 'task-' + Date.now(),
            title,
            type,
            difficulty,
            reward,
            deadline,
            description: document.getElementById('task-description').value || '无详细描述',
            publisher: Auth.getCurrentUser().username,
            createdAt: new Date().toISOString()
        };
        
        // 保存任务
        Data.addTask(newTask);
        
        // 重置表单
        document.getElementById('publish-task-form').reset();
        
        // 显示成功消息
        UI.showSuccessMessage('任务发布成功！');
        
        // 切换到任务大厅
        Router.navigateTo('tasks-page');
        UI.updateActiveNavLink(document.getElementById('nav-tasks'));
        
        // 重新加载任务列表
        this.loadedTasks = 0;
        this.loadTasks();
    }
};