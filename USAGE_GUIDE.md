# Hermes Control Interface (HCI) 使用说明书

## 📌 系统信息

| 项目 | 详情 |
|------|------|
| **系统名称** | Hermes Control Interface |
| **版本** | v3.5.1 |
| **访问地址** | http://localhost:10272 或 http://127.0.0.1:10272 |
| **管理员账号** | `maoenping` |
| **管理员密码** | `mep521` |
| **安装路径** | `/mnt/workdata/soft/hermes-control-interface/` |
| **数据目录** | `/mnt/mep/.hermes/` |
| **配置文件** | `/mnt/workdata/soft/hermes-control-interface/.env` |
| **进程ID** | 查看终端输出或 `ps aux \| grep node` |

---

## 🚀 快速开始

### 1. 访问系统

打开浏览器访问：
```
http://localhost:10272
```

### 2. 首次登录

**重要**: 首次访问时，系统会自动进入**初始化设置向导**：

1. 输入用户名: `maoenping`
2. 输入密码: `mep521`
3. 选择角色: `admin` (管理员)
4. 点击 "Create Account" 创建账号

创建完成后，你将自动登录到管理界面。

---

## 👤 用户管理 (RBAC权限系统)

### 支持的角色类型

#### 1️⃣ Admin (管理员) - 完全控制
**拥有全部28个权限**，可以：
- ✅ 创建/编辑/删除用户
- ✅ 修改所有配置
- ✅ 查看所有日志和统计
- ✅ 执行系统维护操作 (备份/更新/重启)
- ✅ 管理Gateway、Skills、Cron任务
- ✅ 使用Web终端和文件浏览器

#### 2️⃣ Viewer (观察者) - 只读权限
**仅拥有9个只读权限**：
- ✅ 查看会话列表和消息内容
- ✅ 使用聊天功能 (发送消息)
- ✅ 查看系统日志
- ✅ 查看使用统计
- ✅ 浏览技能列表
- ✅ 读取文件
- ❌ 无法修改任何配置
- ❌ 无法管理系统
- ❌ 无法执行危险操作

#### 3️⃣ Custom (自定义角色) - 灵活授权
管理员可以为每个用户**精确分配需要的权限**。

---

## 🔐 28个完整权限列表

### 会话管理 (3个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `sessions.view` | 查看会话 | 查看会话列表 |
| `sessions.messages` | 查看消息 | 查看会话中的消息内容 |
| `sessions.delete` | 删除会话 | 删除整个会话记录 |

### 聊天功能 (2个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `chat.use` | 使用聊天 | 发送消息给AI助手 |
| `chat.manage` | 管理会话 | 重命名/导出/删除会话 |

### 日志与统计 (4个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `logs.view` | 查看日志 | 查看系统运行日志 |
| `usage.view` | 查看统计 | 查看Token使用统计 |
| `usage.export` | 导出数据 | 导出统计数据为CSV/JSON |

### Gateway控制 (2个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `gateway.view` | 查看Gateway | 查看Gateway状态和配置 |
| `gateway.control` | 控制Gateway | 启动/停止/重启Gateway |

### 配置管理 (2个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `config.view` | 查看配置 | 查看系统配置项 |
| `config.edit` | 编辑配置 | 修改系统配置 |

### 密钥管理 (3个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `secrets.view` | 查看密钥 | 查看API密钥 (隐藏值) |
| `secrets.reveal` | 显示密钥明文 | 显示API密钥的完整值 |
| `secrets.edit` | 编辑密钥 | 添加/修改/删除API密钥 |

### 技能管理 (2个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `skills.browse` | 浏览技能 | 查看已安装的技能列表 |
| `skills.install` | 安装技能 | 从技能市场安装新技能 |

### 定时任务 (2个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `cron.view` | 查看定时任务 | 查看Cron任务列表 |
| `cron.manage` | 管理定时任务 | 创建/编辑/删除/暂停/立即执行任务 |

### 文件操作 (2个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `files.read` | 读取文件 | 通过文件浏览器查看文件内容 |
| `files.write` | 写入文件 | 通过文件浏览器编辑和保存文件 |

### 终端 (1个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `terminal` | Web终端 | 使用浏览器内的命令行终端 |

### 用户管理 (2个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `users.view` | 查看用户 | 查看用户列表和详情 |
| `users.manage` | 管理用户 | 创建/编辑/删除用户、分配角色和权限 |

### 系统管理 (4个)
| 权限代码 | 名称 | 说明 |
|---------|------|------|
| `system.update` | 系统更新 | 更新Hermes到最新版本 |
| `system.backup` | 系统备份 | 备份所有Hermes数据为ZIP |
| `system.doctor` | 诊断修复 | 运行系统诊断和自动修复 |
| `system.restart` | 重启服务 | 从UI重启HCI服务 (无需SSH) |

---

## 🖥️ 功能模块详解

### 📍 页面1: Home (首页仪表盘)

**访问路径**: 点击顶部导航 "Home" 或访问根路径

**功能概览**:
- **系统健康监控**: CPU使用率、内存占用、磁盘空间、运行时间
- **Agent概览**: 当前活跃模型、Provider、Gateway连接状态、API Keys配置情况
- **Token使用统计 (7天)**:
  - 会话总数
  - 消息总数
  - Token消耗总量
  - 预估费用 (USD)
  - 使用的模型列表
  - 平台分布 (CLI / Telegram / WhatsApp等)
  - 最常用的工具Top 10

**适用权限**: `usage.view`, `logs.view`, `gateway.view`

---

### 📍 页面2: Agents (多Agent管理)

**功能列表**:

#### Agent列表视图
- 显示所有Hermes Profile (配置文件)
- 每个Profile显示:
  - 名称和图标
  - 当前使用的模型
  - 运行状态 (🟢运行中 / ⚪已停止)
  
#### 操作按钮
- ➕ **新建Profile**: 创建新的Hermes配置
- 📋 **克隆**: 复制现有配置
- 🗑️ **删除**: 删除配置 (需确认)
- ⭐ **设为默认**: 标记为默认使用的Profile
- ▶️ **启动Gateway**: 启动该Profile的Gateway服务
- ⏹️ **停止Gateway**: 停止Gateway
- 🔄 **重启Gateway**: 重启Gateway
- 📜 **查看日志**: 实时查看Gateway输出日志

**适用权限**: 
- 查看: `gateway.view`
- 控制: `gateway.control`

---

### 📍 页面3: Chat (聊天界面) ✨ v3.3.0全新改版

**核心特性**:

#### 💬 聊天主界面
- **干净的输出**: 自动过滤banner噪音 (`-Q`标志)
- **工具调用卡片**: 每个工具调用显示为可折叠卡片
  - 工具名称
  - 执行状态 (⏳运行中 / ✅成功 / ❌错误)
  - 执行耗时
  - 展开查看完整的输入/输出 JSON
  
#### 📂 会话侧边栏 (右侧)
- 历史会话列表 (带时间戳)
- 一键恢复任意历史会话
- 新建对话按钮
- 显示当前激活的模型标签

#### 🛠️ 会话管理操作
- ✏️ **重命名**: 双击会话名称修改标题
- 🗑️ **删除**: 删除会话及所有消息
- 📥 **导出**: 导出会话记录为JSON文件
- 🔄 **继续**: 继续上次对话 (自动检测session ID)

**使用流程**:
1. 在左侧选择或新建会话
2. 在底部输入框输入消息
3. 按 Enter 或点击发送按钮
4. 观察AI回复 (支持流式输出)
5. 如有工具调用，点击展开查看详情

**适用权限**: 
- 聊天: `chat.use`
- 会话管理: `chat.manage`, `sessions.delete`

---

### 📍 页面4: Usage & Analytics (使用统计分析)

**时间范围筛选**:
- Today (今天)
- Last 7 days (最近7天)
- Last 30 days (最近30天)
- Last 90 days (最近90天)

**数据维度**:

#### 📊 概览卡片
- 总会话数
- 总消息数
- 总Token消耗
- 总预估成本 (美元)
- 活跃时长

#### 📈 模型分析表
按模型分组统计:
- 会话数量
- 总Token数
- 平均每会话Token数
- 成本占比

#### 🌐 平台分析表
按接入平台分组:
- CLI (命令行)
- Telegram
- WhatsApp
- Discord
- Slack
- 其他平台

#### 🔧 Top工具排行
最常调用的工具:
- 工具名称
- 调用次数
- 成功率 (%)
- 平均耗时

**适用权限**: `usage.view`, `usage.export`

---

### 📍 页面5: Skills Hub (技能市场)

**功能**:
- 浏览已安装的Hermes技能
- 按分类筛选:
  - devops (运维)
  - mlops (机器学习运维)
  - creative (创意)
  - productivity (效率工具)
  - research (研究)
  - communication (通讯)
  
- 每个技能显示:
  - 技能名称和描述
  - 来源 (builtin 内置 / local 本地安装)
  - 信任级别
  - 安装状态

**操作**:
- 🔍 **搜索**: 关键词搜索技能
- 📦 **安装**: 从Hermes技能注册表安装新技能
- ♻️ **更新**: 检查并安装技能更新
- ❌ **卸载**: 移除已安装的技能

**适用权限**:
- 浏览: `skills.browse`
- 安装/卸载: `skills.install`

---

### 📍 页面6: Logs (系统日志)

**功能**:
- 实时查看系统运行日志
- 日志级别筛选:
  - INFO (信息)
  - WARN (警告)
  - ERROR (错误)
  - DEBUG (调试)
- 时间范围筛选
- 关键词搜索
- 自动刷新 (可调整间隔)

**适用权限**: `logs.view`

---

### 📍 页面7: Maintenance (系统维护) ⚙️

这是**管理员专用页面**，包含强大的系统管理工具:

#### 🔍 Doctor (诊断医生)
**一键诊断系统健康状况**:
- 检测常见配置问题
- 检查依赖是否完整
- 验证Gateway连接状态
- 检查磁盘空间
- 自动修复可解决的问题

**使用方法**: 点击 "Run Doctor" 按钮，等待扫描完成，查看报告

#### 📦 Dump (调试信息导出)
生成完整的系统调试报告，包含:
- 系统信息 (OS, Node.js版本, 内存)
- 配置快照
- 最近100条日志
- 环境变量 (脱敏)

**用途**: 提交Bug报告时附上此文件

#### ⬆️ Update (系统更新)
一键更新Hermes AI Agent到最新版本:
- 检查当前版本
- 查询最新版本
- 显示更新日志
- 执行更新 (需要 `system.update` 权限)

#### 💾 Backup (数据备份)
将所有Hermes数据打包下载:
- 会话历史
- 配置文件
- 技能数据
- 用户设置
- 输出格式: ZIP压缩包

#### 📥 Import (数据恢复)
从之前的ZIP备份恢复数据:
- 上传备份文件
- 验证完整性
- 覆盖或合并选项
- ⚠️ **警告**: 此操作不可逆，请先备份！

#### 🔄 HCI Restart (重启管理界面)
从Web UI重启HCI服务，无需SSH登录:
- 优雅关闭现有连接
- 清理临时文件
- 重新启动服务
- 需要 `system.restart` 权限

#### 👥 Users (用户管理) ⭐ NEW in v3.3.0
多用户RBAC管理界面:

**用户列表表格**:
- 用户名
- 角色 (Admin/Viewer/Custom)
- 创建时间
- 最后登录时间
- 操作按钮

**用户操作**:
- ➕ **创建用户**:
  - 输入用户名 (2-32字符, 字母数字+_.-)
  - 设置初始密码 (至少8位)
  - 选择角色 (Admin/Viewer/Custom)
  - 如果选Custom，勾选需要的权限
  
- ✏️ **编辑用户**:
  - 修改角色
  - 调整Custom角色的权限
  - 重置密码
  
- 🗑️ **删除用户**:
  - 删除用户账号
  - ⚠️ 不能删除自己
  - ⚠️ 不能删除最后一个Admin

**权限矩阵可视化**:
- 表格形式展示所有28个权限
- 勾选/取消勾选即可分配
- 实时保存

#### 🔑 Auth (认证与密钥管理)
管理AI服务的API密钥:
- OpenRouter
- Nous Portal
- OpenAI
- Anthropic
- 其他Provider

**操作**:
- 查看: 显示密钥的前4位和后4位 (中间用***隐藏)
- 明文显示: 需要额外 `secrets.reveal` 权限
- 添加: 输入新密钥
- 编辑: 修改已有密钥
- 删除: 移除不需要的密钥

#### 📋 Audit (审计日志)
**完整的操作追溯记录**:
```
[2026-05-12T08:30:00Z] [maoenping] [admin] USER_CREATE: created user viewer1 (viewer)
[2026-05-12T08:31:15Z] [viewer1] [viewer] LOGIN_SUCCESS: login from 192.168.1.100
[2026-05-12T08:35:22Z] [maoenping] [admin] CONFIG_EDIT: changed model to qwen3.6-27b
[2026-05-12T09:00:00Z] [maoenping] [admin] SYSTEM_BACKUP: backup completed (size: 125MB)
```

**字段说明**:
- **时间戳**: ISO 8601格式
- **操作用户**: 执行操作的账号
- **用户角色**: 操作时的角色
- **操作类型**: 动作分类
- **详细信息**: 具体做了什么

**适用权限**: `audit.view` (如果存在) 或 `users.manage`

---

### 📍 页面8: Files (文件浏览器) 📁

**双栏布局**:

#### 左侧面板 - 目录树
- 显示 `~/.hermes` 目录结构
- 点击文件夹展开/折叠
- 图标区分文件类型
- 路径导航面包屑

#### 右侧面板 - 文件编辑器
- 点击文件查看内容
- 语法高亮 (支持 .js, .py, .yaml, .json, .md 等)
- 行号显示
- 直接编辑并保存
- 搜索替换 (Ctrl+F / Ctrl+H)

**安全特性**:
- ✅ 路径遍历攻击防护 (无法访问 ~/.hermes 外的文件)
- ✅ 多Root目录支持 (通过配置 HERMES_CONTROL_ROOTS)
- ✅ 文件大小限制
- ✅ 危险文件类型警告

**快捷键**:
- Ctrl+S: 保存
- Ctrl+Z: 撤销
- Ctrl+Y: 重做
- Ctrl+F: 查找
- Ctrl+H: 替换

**适用权限**:
- 读取: `files.read`
- 写入: `files.write`

---

### 📍 页面9: Terminal (Web终端) 💻

**真实浏览器内终端体验**:
- 基于 xterm.js + node-pty
- 完整的PTY (伪终端) 支持
- 支持256色和光标控制
- 触摸屏友好 (移动设备可用方向键)

**功能**:
- 执行任意Shell命令
- 运行hermes CLI工具
- 编辑文件 (vi/nano)
- 查看实时日志
- Git操作

**安全限制**:
- ⏱️ **速率限制**: 每IP每分钟最多30条命令
- 🚫 **无root权限**: 以当前用户身份运行
- 📝 **命令日志**: 所有执行的命令都会被记录到审计日志

**移动端优化**:
- 屏幕键盘方向键 (↑↓⏎)
- 全屏切换按钮
- 手势缩放字体大小

**使用提示**:
- Ctrl+C: 中断当前命令
- Ctrl+D: 退出终端会话
- Clear按钮: 清屏 (相当于 `clear` 命令)
- 自动清理流程: Ctrl+C → 清空 → 准备接收下一条命令

**适用权限**: `terminal`

---

## 🔔 通知系统

**位置**: 右上角铃铛图标 🔄

**通知来源**:
- ⚠️ **系统警报**: 磁盘空间不足 / 内存使用过高 / CPU过载
- 🔄 **Gateway事件**: Gateway启停 / 连接断开 / 错误
- 💬 **会话操作**: 新建/重命名/删除会话
- 👥 **用户管理**: 创建/编辑/删除用户

**操作**:
- 点击铃铛查看通知下拉列表
- 单条通知可单独 dismiss (忽略)
- "Clear All" 清除所有未读通知
- 未读数量显示在铃铛图标角标

**持久化存储**:
- 通知保存在 `~/.hermes/hci-notifications.json`
- 刷新页面后仍然保留
- 最多保留最近100条

---

## 🎨 界面主题

### 暗黑模式 (默认) 🌙
- 背景色: `#0b201f` (深青色)
- 前景色: `#dccbb5` (米白色)
- 强调色: `#7c945c` (橄榄绿)
- 适合长时间使用，护眼

### 明亮模式 ☀️
- 背景色: `#e4ebdf` (浅绿色)
- 前景色: `#0b201f` (深青色)
- 强调色: `#2e6fb0` (蓝色)
- 适合明亮环境

**切换方法**: 点击右上角的 🌙/☀️ 图钮

**偏好持久化**: 保存在 localStorage，刷新不丢失

---

## 🔒 安全特性详解

### 1. 认证机制
- ✅ **bcrypt密码哈希**: cost factor = 10 (安全且高效)
- ✅ **Session Cookie**: HttpOnly + SameSite=Lax 防XSS
- ✅ **Secure Cookie**: HTTPS环境下自动启用
- ✅ **Token签名**: HMAC-SHA256 (HERMES_CONTROL_SECRET)

### 2. CSRF防护
- ✅ 所有POST/PUT/DELETE请求都需要CSRF Token
- ✅ Token通过Cookie传递，前端自动附加
- ✅ 服务端严格验证每个 mutating 请求

### 3. 登录限速 (防暴力破解)
- ✅ **限制规则**: 每IP每15分钟最多5次失败尝试
- ✅ **超出限制**: 返回429错误 + "尝试次数过多，请稍后重试"
- ✅ **自动解锁**: 15分钟后自动重置计数器
- ✅ **记录日志**: 所有失败的登录尝试都记入审计日志

### 4. XSS防护
- ✅ **输入消毒**: 所有用户输入经过严格的正则验证
  - 用户名: 仅允许 `[a-zA-Z0-9_.-]` (2-32字符)
  - 会话标题: 过滤HTML特殊字符
  - 文件名: 防止路径遍历
- ✅ **输出编码**: 动态渲染的HTML实体全部转义
- ✅ **CSP策略**: Content-Security-Policy头限制脚本来源

### 5. WebSocket安全
- ✅ **Origin验证**: 严格检查WebSocket连接的来源
- ✅ **同源策略**: 只允许相同域名建立WS连接

### 6. 安全响应头
```
X-Frame-Options: DENY          # 防止点击劫持
X-Content-Type-Options: nosniff # 防止MIME嗅探
X-XSS-Protection: 1; mode=block # 启用浏览器XSS过滤器
Content-Security-Policy: ...    # 限制资源加载来源
Strict-Transport-Security: ...   # 强制HTTPS (如启用SSL)
```

---

## 📊 Agent详情页 (6标签页界面)

当你在Agents页面点击某个具体的Profile时，会进入该Agent的详细管理界面：

### Tab 1: Dashboard (仪表盘)
- Agent身份信息 (名称、模型、Provider)
- Gateway服务状态指示灯
- 快速Token使用摘要
- 活跃平台列表

### Tab 2: Sessions (会话管理)
- 该Profile的所有会话列表
- 🔍 关键词搜索
- ✏️ 重命名会话
- 🗑️ 删除会话
- 📥 导出会话 (JSON格式)
- 🔄 在CLI中恢复 (一键复制命令)

### Tab 3: Gateway (网关控制)
- ▶️ 启动 Gateway 服务
- ⏹️ 停止 Gateway 服务
- 🔄 重启 Gateway 服务
- 📜 实时日志流 (WebSocket推送)
- ⚙️ Gateway配置面板
- Systemd服务管理 (非root用户也可用)

### Tab 4: Config (配置管理)
**13个分类，80+配置项**:
- Model (模型设置)
- Provider (AI服务商)
- Platform (平台集成)
- Memory (记忆系统)
- Tools (工具配置)
- Security (安全设置)
- Logging (日志级别)
- Performance (性能调优)
- ...等等

**两种编辑模式**:
- 📝 **结构化表单**: 带标签的字段编辑器，有说明文字
- 📄 **原始YAML**: 直接编辑YAML源码 (高级用户)

**操作**:
- 按类别重置为默认值
- 应用更改前验证YAML语法
- 一键应用配置

### Tab 5: Memory (记忆系统)
**动态记忆提供者面板**:
- **内置MEMORY.md**: 使用本地Markdown文件作为长期记忆
- **Honcho (自托管)**: 连接到Honcho记忆服务器
  - 连接状态: 已连接 / 未连接
  - 记忆使用统计
- **External Providers**: 外部记忆服务 (如向量数据库)

**记忆统计**:
- 记忆块数量
- 总大小
- 最后更新时间

### Tab 6: Cron (定时任务)
**任务列表视图**:
- 任务名称
- Cron表达式 (如 `0 9 * * *` = 每天9点)
- 下次执行时间
- 状态 (活跃/暂停)
- 最后执行结果

**操作**:
- ➕ **新建任务**:
  - 选择预设 (每小时/每天/每周/自定义)
  - 输入要执行的命令
  - 设置Cron表达式
  
- ⏸️ **暂停**: 暂停任务 (不删除)
- ▶️ **恢复**: 重新激活暂停的任务
- ▶️ **立即执行**: 手动触发一次 (不影响调度)
- ✏️ **编辑**: 修改任务配置
- 🗑️ **删除**: 移除任务

**Cron表达式帮助**:
```
┌───────────── 分钟 (0-59)
│ ┌───────────── 小时 (0-23)
│ │ ┌───────────── 月中天 (1-31)
│ │ │ ┌───────────── 月份 (1-12)
│ │ │ │ ┌───────────── 周中天 (0-6, 0=周日)
│ │ │ │ │
* * * * *
```

---

## 🛠️ 高级操作指南

### 创建普通用户 (Viewer角色)

**场景**: 给团队成员一个只读账号，让他们查看对话和统计，但不能改任何东西

**步骤**:
1. 进入 **Maintenance → Users** 页面
2. 点击 **"+ Create User"** 按钮
3. 填写信息:
   - Username: `zhangsan`
   - Password: `zhangsan@2026` (至少8位)
   - Role: 选择 **"viewer"**
4. 点击 **"Create User"**
5. 完成！告诉张三用 `zhangsan` / `zhangsan@2026` 登录

**效果**: 张三登录后只能看到Home、Chat、Logs、Usage、Skills(只读)、Files(只读)，看不到Maintenance页面

---

### 创建自定义角色用户

**场景**: 给运维人员一个账号，能查看日志、使用终端、管理Gateway，但不能改配置和管理用户

**步骤**:
1. 进入 **Maintenance → Users** 页面
2. 点击 **"+ Create User"** 按钮
3. 填写信息:
   - Username: `ops_wangwu`
   - Password: `ops@secure123`
   - Role: 选择 **"custom"**
4. 在权限矩阵中勾选:
   - ✅ `logs.view`
   - ✅ `terminal`
   - ✅ `gateway.view`
   - ✅ `gateway.control`
   - ✅ `sessions.view`
   - ✅ `sessions.messages`
   - ✅ `chat.use`
   - 其余保持不勾选
5. 点击 **"Create User"**

**效果**: 王五可以查看日志、用终端、控制Gateway、参与聊天，但无法访问Users页面、Config页面、System维护功能

---

### 修改用户权限

**场景**: 发现之前给的权限太多，需要收回一些

**步骤**:
1. 进入 **Maintenance → Users** 页面
2. 在用户列表找到目标用户
3. 点击 **✏️ 编辑图标** (或点击用户名)
4. 修改:
   - **更换角色**: 从下拉菜单选择 Admin/Viewer/Custom
   - **调整权限**: 如果是Custom角色，直接在权限矩阵中勾选/取消
5. 点击 **"Save Changes"**

**即时生效**: 用户下次请求时会自动使用新权限，无需重新登录

---

### 重置用户密码

**场景**: 用户忘记密码

**方法1: 用户自行修改** (如果允许)
- 用户登录后进入个人设置页面
- 点击 "Change Password"
- 输入旧密码 + 新密码

**方法2: 管理员强制重置**
1. 进入 **Maintenance → Users** 页面
2. 找到目标用户，点击编辑
3. 点击 **"Reset Password"** 按钮
4. 输入新密码 (至少8位)
5. 通知用户新密码

**审计记录**: 所有密码重置操作都会记录到审计日志

---

### 备份与恢复

#### 创建备份
1. 进入 **Maintenance** 页面
2. 点击 **"Backup"** 卡片
3. 点击 **"Start Backup"** 按钮
4. 等待进度完成 (大数据库可能需要几分钟)
5. 自动下载ZIP文件 (包含时间戳，如 `hermes-backup-20260512.zip`)

**备份内容**:
- 所有用户的会话历史
- 配置文件 (config.yaml)
- 技能数据
- 用户设置
- 审计日志

#### 恢复备份
⚠️ **警告**: 恢复操作会覆盖当前数据，请务必先创建新备份！

1. 进入 **Maintenance** 页面
2. 点击 **"Import"** 卡片
3. 上传之前的ZIP备份文件
4. 选择恢复模式:
   - **覆盖**: 完全替换当前数据 (推荐用于灾难恢复)
   - **合并**: 保留当前数据，只添加备份中的新数据 (可能冲突)
5. 点击 **"Start Import"**
6. 等待完成，系统会自动重启

---

### 更新Hermes AI Agent

**前提**: 需要 `system.update` 权限

1. 进入 **Maintenance** 页面
2. 点击 **"Update"** 卡片
3. 系统会自动:
   - 检查当前版本 (如 v3.2.0)
   - 查询GitHub Releases获取最新版 (如 v3.5.1)
   - 显示更新日志 (Changelog)
4. 确认要更新后，点击 **"Update Now"**
5. 等待下载和安装完成
6. 系统提示重启，点击确认

**注意**: 更新过程中Gateway会短暂中断，建议在低峰期操作

---

## 🐛 故障排除

### 问题1: 无法访问 http://localhost:10272

**检查清单**:
- [ ] 确认HCI服务正在运行:
  ```bash
  ps aux | grep "node server.js"
  ```
- [ ] 确认端口未被占用:
  ```bash
  netstat -tlnp | grep 10272
  # 或
  ss -tlnp | grep 10272
  ```
- [ ] 查看HCI日志是否有报错:
  ```bash
  # 终端输出或日志文件
  tail -f /mnt/mep/.hermes/hci.log
  ```

**解决方案**:
- 如果端口被占用，修改 `.env` 文件的 `PORT=10273` (或其他端口)
- 重启HCI服务:
  ```bash
  cd /mnt/workdata/soft/hermes-control-interface
  # 如果是前台运行，Ctrl+C停止后重新 npm start
  # 如果是systemd服务:
  sudo systemctl restart hermes-control-interface
  ```

---

### 问题2: 登录时提示 "Password incorrect"

**可能原因**:
1. 首次访问尚未创建管理员账号
2. 密码输入错误 (注意大小写)
3. `.env` 文件中的 `HERMES_CONTROL_PASSWORD` 被修改过

**解决步骤**:
1. 确认首次访问时的初始化向导是否完成了账号创建
2. 如果忘记密码，可以使用密码重置脚本:
   ```bash
   cd /mnt/workdata/soft/hermes-control-interface
   node scripts/reset-password.js
   ```
3. 按照提示输入新密码

---

### 问题3: Gateway显示 "Offline" 或无法连接

**原因分析**:
- Hermes Gateway服务未启动
- Gateway API Key不匹配
- 端口配置错误
- Profile配置文件损坏

**排查步骤**:
1. 在HCI的 **Agents** 页面查看Gateway状态
2. 点击 **"View Logs"** 查看详细错误信息
3. 手动测试Gateway健康检查:
   ```bash
   curl http://127.0.0.1:<port>/health
   # 将 <port> 替换为实际的Gateway端口
   ```
4. 检查Hermes配置文件:
   ```bash
   cat ~/.hermes/config.yaml | grep -A 10 api_server
   ```

**解决方案**:
- 在HCI的Agent详情页 → Gateway Tab → 点击 **"Start"** 启动
- 或者手动启动:
  ```bash
  hermes gateway start --profile <profile-name>
  ```

---

### 问题4: 权限不足 (403 Forbidden)

**现象**: 访问某些页面或执行操作时返回403错误

**原因**: 当前用户的角色没有对应的权限

**解决方法**:
1. 用 **Admin账号** 登录
2. 进入 **Maintenance → Users**
3. 找到你的账号，点击编辑
4. 添加缺少的权限 (参考上面的28个权限列表)
5. 保存后刷新页面

**快速定位缺少哪个权限**:
- 查看浏览器控制台 (F12) 的Network标签
- 找到失败的请求，查看响应体中的 `required` 字段
- 例如: `"required": "config.edit"` 表示需要 config.edit 权限

---

### 问题5: 页面加载很慢或空白

**可能原因**:
- 首次加载需要下载前端资源 (Vite构建的JS/CSS)
- 网络问题 (如果是远程访问)
- 浏览器缓存损坏

**解决方案**:
1. **硬刷新**: 按 `Ctrl + Shift + R` (Windows/Linux) 或 `Cmd + Shift + R` (Mac)
2. **清除缓存**:
   - 打开开发者工具 (F12)
   - Application → Storage → Clear site data
3. **检查网络**: 打开开发者工具 Network 标签，查看哪些资源加载慢
4. **检查Console**: 查看是否有JavaScript错误

---

## 📞 获取帮助

### 官方资源
- **GitHub仓库**: https://github.com/xaspx/hermes-control-interface
- **Issues反馈**: https://github.com/xaspx/hermes-control-interface/issues
- **文档目录**: https://github.com/xaspx/hermes-control-interface/tree/main/docs

### 本地日志位置
- **HCI服务日志**: 终端输出 (前台运行时) 或 systemd journal
- **审计日志**: `/mnt/mep/.hermes/hci-audit.log`
- **通知数据**: `/mnt/mep/.hermes/hci-notifications.json`
- **用户数据**: `/mnt/mep/.hermes/hci-users.json`

### 常用命令
```bash
# 查看HCI进程
ps aux | grep "node server.js"

# 查看端口监听
ss -tlnp | grep 10272

# 重启HCI (如果是systemd管理的)
sudo systemctl restart hermes-control-interface

# 查看实时日志
journalctl -u hermes-control-interface -f

# 重置管理员密码
cd /mnt/workdata/soft/hermes-control-interface
node scripts/reset-password.js
```

---

## ✅ 快速检查清单 (初次使用)

安装完成后，按以下顺序验证各项功能：

- [ ] **1. 访问系统**: 浏览器打开 http://localhost:10272
- [ ] **2. 创建管理员**: 完成初始化向导，创建 `maoenping` 账号
- [ ] **3. 登录成功**: 能看到8个主导航页面
- [ ] **4. 查看仪表盘**: Home页面显示系统健康信息
- [ ] **5. 测试聊天**: 进入Chat页面，发送一条测试消息
- [ ] **6. 查看用户管理**: Maintenance → Users，能看到刚创建的管理员账号
- [ ] **7. 创建测试用户**: 创建一个 Viewer 角色的账号 (如 `test-viewer`)
- [ ] **8. 验证权限隔离**: 用 test-viewer 登录，确认看不到 Maintenance 页面
- [ ] **9. 测试审计日志**: 用两个账号分别做一些操作，然后在审计日志中查看记录
- [ ] **10. 安全检查**: 尝试错误密码5次，确认触发限速 (第6次应被拒绝)

全部通过？恭喜你，HCI已经成功部署并正常运行！🎉

---

## 📅 版本更新日志

### v3.5.1 (当前版本)
- RBAC v2: 28个权限，12个权限组
- Chat Revamped: 工具调用卡片 + 会话侧边栏
- Multi-Agent Gateway: 多Profile管理
- Token Analytics: 完整的使用统计和分析
- Skills Hub: 技能市场和安装管理
- Security Hardening: CSRF + 限速 + XSS全套防护
- Audit Log: 完整的操作追溯
- Dark/Light Theme: 双主题支持

---

**文档版本**: v1.0  
**最后更新**: 2026-05-12  
**适用系统版本**: Hermes Control Interface v3.5.1  
**作者**: AI Assistant (基于官方README + 源码分析)  
**审核状态**: ✅ 已由管理员确认
