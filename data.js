const Data = {
    init() {
        // 初始化数据
        this.initLocalStorage();
    },
    
    initLocalStorage() {
        // 检查本地存储中是否有数据，没有则初始化
        if (!localStorage.getItem('users')) {
            localStorage.setItem('users', JSON.stringify(this.defaultUsers()));
        }
        
        if (!localStorage.getItem('tasks')) {
            localStorage.setItem('tasks', JSON.stringify(this.defaultTasks()));
        }
    },
    
    defaultUsers() {
        // 默认用户数据 (密码都是123456)
        return [
            {
                id: 'user-1',
                username: 'admin',
                password: 'e10adc3949ba59abbe56e057f20f883e', // md5('123456')
                role: 'admin',
                balance: 1000
            },
            {
                id: 'user-2',
                username: 'testuser',
                password: 'e10adc3949ba59abbe56e057f20f883e', // md5('123456')
                role: 'user',
                balance: 500
            }
        ];
    },
    
    defaultTasks() {
        // 默认任务数据
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        
        const twoDaysAgo = new Date(today);
        twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
        
        return [
            {
                id: 'task-1',
                title: '网站前端页面开发',
                type: 'programming',
                difficulty: 'medium',
                reward: 500,
                deadline: 7,
                description: '需要开发一个响应式网站的前端页面，包括首页、列表页、详情页和用户中心。要求使用HTML、CSS和JavaScript，兼容主流浏览器。',
                publisher: 'admin',
                createdAt: yesterday.toISOString()
            },
            {
                id: 'task-2',
                title: '公司LOGO设计',
                type: 'design',
                difficulty: 'medium',
                reward: 300,
                deadline: 5,
                description: '为科技公司设计一个现代感强的LOGO，需要提供至少3个方案供选择，最终交付源文件。',
                publisher: 'testuser',
                createdAt: today.toISOString()
            },
            {
                id: 'task-3',
                title: '产品说明书撰写',
                type: 'writing',
                difficulty: 'easy',
                reward: 100,
                deadline: 3,
                description: '为一款智能手表撰写产品说明书，要求语言简洁明了，突出产品特点和使用方法。',
                publisher: 'admin',
                createdAt: twoDaysAgo.toISOString()
            },
            {
                id: 'task-4',
                title: '市场调研报告',
                type: 'research',
                difficulty: 'hard',
                reward: 800,
                deadline: 10,
                description: '针对智能家居市场进行深入调研，分析主要品牌、市场份额、用户需求和发展趋势，形成详细报告。',
                publisher: 'testuser',
                createdAt: yesterday.toISOString()
            },
            {
                id: 'task-5',
                title: '客户数据整理',
                type: 'data',
                difficulty: 'easy',
                reward: 150,
                deadline: 2,
                description: '将客户信息从PDF文件整理到Excel表格中，确保数据准确无误，格式统一。',
                publisher: 'admin',
                createdAt: today.toISOString()
            }
        ];
    },
    
    // 用户相关方法
    getUsers() {
        return JSON.parse(localStorage.getItem('users') || '[]');
    },
    
    saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    },
    
    validateUser(username, password) {
        const users = this.getUsers();
        // 简单加密处理 (实际项目中应该使用更安全的加密方式)
        const md5Password = this.simpleMD5(password);
        return users.find(user => user.username === username && user.password === md5Password);
    },
    
    checkUsernameExists(username) {
        const users = this.getUsers();
        return users.some(user => user.username === username);
    },
    
    createUser(username, password) {
        const users = this.getUsers();
        const newUser = {
            id: 'user-' + Date.now(),
            username,
            password: this.simpleMD5(password),
            role: 'user',
            balance: 50 // 新用户赠送50元
        };
        
        users.push(newUser);
        this.saveUsers(users);
        return newUser;
    },
    
    // 任务相关方法
    getTasks() {
        return JSON.parse(localStorage.getItem('tasks') || '[]');
    },
    
    saveTasks(tasks) {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    },
    
    getTaskById(taskId) {
        const tasks = this.getTasks();
        return tasks.find(task => task.id === taskId);
    },
    
    addTask(task) {
        const tasks = this.getTasks();
        tasks.unshift(task); // 添加到数组开头
        this.saveTasks(tasks);
        return task;
    },
    
    // 工具方法：简单的MD5模拟 (实际项目中应使用专业加密库)
    simpleMD5(str) {
        // 这只是一个简单的哈希模拟，实际应用中请使用标准MD5实现
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // 转换为32位整数
        }
        return Math.abs(hash).toString(16);
    }
};