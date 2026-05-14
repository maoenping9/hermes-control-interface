// Hermes Control Interface - 中文翻译初始化
// 在页面加载后自动翻译UI文本

(function() {
  // 翻译字典
  const translations = {
    // 导航
    'Home': '首页',
    'Agents': '智能体',
    'Usage': '使用统计',
    'Skills': '技能中心',
    'Chat': '聊天',
    'Logs': '日志',
    'Monitor': '监控',
    'Maintenance': '维护',
    'Files': '文件',
    'Office': '工作台',

    // 通用按钮
    'Send': '发送',
    'Stop': '停止',
    'Cancel': '取消',
    'Delete': '删除',
    'Save': '保存',
    'Update': '更新',
    'Close': '关闭',
    'Create': '创建',
    'Edit': '编辑',
    'Rename': '重命名',
    'Pin': '置顶',
    'Unpin': '取消置顶',

    // 登录
    'First run — create admin account': '首次运行 — 创建管理员账号',
    'Enter credentials to continue': '请输入凭据以继续',
    'unlock': '解锁',
    'create admin': '创建管理员',
    'Login failed': '登录失败',
    'Connection error': '连接错误',
    'Passwords do not match': '两次密码输入不一致',
    'Password must be at least 8 characters': '密码至少8位',

    // 用户菜单
    'admin': '管理员',
    'User Management': '用户管理',
    'Change Password': '修改密码',
    'Logout': '退出登录',
    'Current password': '当前密码',
    'New password (min 8 chars)': '新密码 (至少8位)',
    'Confirm new password': '确认新密码',

    // 通知
    'Notifications': '通知',
    'Clear all': '清除全部',
    'No notifications': '暂无通知',

    // 聊天页面
    'Search sessions...': '搜索会话...',
    '+ New Chat': '+ 新建聊天',
    'Type a message... (Enter to send)': '输入消息... (Enter发送)',
    'No conversations yet': '暂无对话',
    'Loading...': '加载中...',
    'Failed to load': '加载失败',
    'No messages yet': '暂无消息',
    'Loading messages...': '加载消息中...',
    'Session renamed': '会话已重命名',
    'Rename failed': '重命名失败',
    'Session deleted': '会话已删除',
    'Delete Session': '删除会话',
    'Delete this session? This cannot be undone.': '确定删除此会话？此操作不可撤销。',
    'No session selected': '未选择会话',
    'Enter a new title.': '输入新标题。',
    'New title': '新标题',

    // Toast消息
    'Copied!': '已复制!',
    'Copy': '复制',

    // 对话框
    'Keyboard Shortcuts': '键盘快捷键',
    'Got it': '知道了',
    'Set as Default Agent?': '设为默认智能体？',
    'Failed to set default': '设置默认失败',
    'Rename': '重命名',
    'Delete': '删除',
    'Connection lost — response may be incomplete': '连接断开 - 回复可能不完整',

    // Home页面
    'System Health': '系统健康',
    'CPU Usage': 'CPU使用率',
    'Memory Usage': '内存使用率',
    'Disk Usage': '磁盘使用率',
    'Uptime': '运行时间',
    'Agent Overview': '智能体概览',
    'Active Model': '当前模型',
    'Provider': '服务商',
    'Gateway Status': 'Gateway状态',
    'Configured Platforms': '已配置平台',
    'API Keys': 'API密钥',
    'Token Usage (7d)': 'Token使用 (7天)',
    'Sessions': '会话数',
    'Messages': '消息数',
    'Total Tokens': 'Token总量',
    'Estimated Cost': '预估费用',
    'Models Used': '使用模型',
    'Platforms': '平台',
    'Top Tools': '常用工具',

    // Maintenance页面
    'Doctor': '系统诊断',
    'Run Diagnostics': '运行诊断',
    'Diagnostics': '诊断',
    'Dump': '调试信息',
    'Generate Debug Summary': '生成调试报告',
    'Update': '系统更新',
    'Check for Updates': '检查更新',
    'Update Now': '立即更新',
    'Update HCI? This will git pull, npm install, and rebuild (~30s).': '更新HCI？这将执行git pull, npm install和重建 (~30秒)',
    'Backup': '备份',
    'Create Backup': '创建备份',
    'Download all Hermes data as a zip file': '将所有Hermes数据打包为zip下载',
    'Import': '导入',
    'Restore from backup zip': '从备份zip恢复',
    'Restart HCI': '重启控制面板',
    'Restart HCI? This will take ~2 seconds.': '重启后约需2秒',
    'Users': '用户管理',
    'Auth': '认证',
    'Audit': '审计日志',

    // 用户管理
    'Create User': '创建用户',
    'Edit User': '编辑用户',
    'Delete User': '删除用户',
    'Username': '用户名',
    'Role': '角色',
    'Created': '创建时间',
    'Last Login': '最后登录',
    'Permissions': '权限',
    'Reset Password': '重置密码',

    // Agents页面
    'New Agent': '新建智能体',
    'Clone': '克隆',
    'Delete': '删除',
    'Set Default': '设为默认',
    'Start': '启动',
    'Stop': '停止',
    'Restart': '重启',
    'View Logs': '查看日志',
    'Profile': '配置',
    'Model': '模型',
    'Gateway': 'Gateway',
    'Status': '状态',
    'running': '运行中',
    'stopped': '已停止',

    // Usage页面
    'Today': '今天',
    'Last 7d': '最近7天',
    'Last 30d': '最近30天',
    'Last 90d': '最近90天',
    'Total Sessions': '总会话数',
    'Total Messages': '总消息数',
    'Total Tokens': 'Token总量',
    'Total Cost': '总费用',
    'Active Hours': '活跃时长',
    'Models': '模型',
    'Platforms': '平台',
    'Top Tools': '常用工具',

    // Skills页面
    'Browse Skills': '浏览技能',
    'Install': '安装',
    'Update': '更新',
    'Uninstall': '卸载',
    'Skill': '技能',
    'Source': '来源',
    'Category': '分类',

    // Logs页面
    'View Logs': '查看日志',
    'Level': '级别',
    'Search': '搜索',

    // Files页面
    'File Explorer': '文件浏览器',
    'Upload': '上传',
    'Download': '下载',

    // Terminal
    'Terminal': '终端',
    'Terminal CLI': '终端命令行',

    // 错误
    'Page not found': '页面未找到',
    'Error loading page': '加载页面出错',

    // 角色
    'admin': '管理员',
    'viewer': '观察者',
    'custom': '自定义',

    // Gateway
    'Gateway health check failed': 'Gateway健康检查失败',
    'WebSocket connected': 'WebSocket已连接',
    'WebSocket disconnected — reconnecting...': 'WebSocket已断开 - 正在重连...',

    // 更多
    'Active': '活跃',
    'Inactive': '不活跃',
    'Enabled': '已启用',
    'Disabled': '已禁用',
    'Yes': '是',
    'No': '否',
    'None': '无',
    'N/A': '不可用',
    'Show more': '展开更多',
    'Show less': '收起',
    'Show more (': '展开更多 (',
    ' more chars)': ' 更多字符)',

    // 确认对话框
    'Confirm': '确认',
    'Are you sure?': '确定吗？',
    'This cannot be undone.': '此操作不可撤销。',
  };

  // 翻译函数
  function translatePage() {
    // 翻译导航链接
    document.querySelectorAll('.nav-link').forEach(el => {
      const text = el.textContent.trim();
      if (translations[text]) {
        el.textContent = translations[text];
      }
    });

    // 翻译按钮
    document.querySelectorAll('button').forEach(el => {
      const text = el.textContent.trim();
      if (translations[text]) {
        el.textContent = translations[text];
      }
    });

    // 翻译标题
    document.querySelectorAll('[class*="title"], [class*="header"], [class*="label"]').forEach(el => {
      const text = el.textContent.trim();
      if (translations[text] && el.children.length === 0) {
        el.textContent = translations[text];
      }
    });

    // 翻译placeholder
    document.querySelectorAll('[placeholder]').forEach(el => {
      const text = el.getAttribute('placeholder');
      if (translations[text]) {
        el.setAttribute('placeholder', translations[text]);
      }
    });

    // 翻译用户角色
    document.querySelectorAll('.user-role').forEach(el => {
      const text = el.textContent.trim();
      if (translations[text]) {
        el.textContent = translations[text];
      }
    });

    // 翻译品牌文字
    document.querySelectorAll('.login-brand, .brand-sub').forEach(el => {
      const text = el.textContent.trim();
      if (translations[text]) {
        el.textContent = translations[text];
      }
    });

    console.log('[I18N] 页面翻译完成');
  }

  // 页面加载完成后翻译
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', translatePage);
  } else {
    translatePage();
  }

  // MutationObserver 监听动态内容变化
  const observer = new MutationObserver((mutations) => {
    let shouldTranslate = false;
    mutations.forEach(mutation => {
      if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
        shouldTranslate = true;
      }
    });
    if (shouldTranslate) {
      setTimeout(translatePage, 100);
    }
  });

  // 观察主内容区域
  setTimeout(() => {
    const main = document.getElementById('main');
    if (main) {
      observer.observe(main, { childList: true, subtree: true });
    }
  }, 1000);

  // 导出翻译函数到全局
  window.translatePage = translatePage;
  window.t = function(key) {
    return translations[key] || key;
  };
})();
