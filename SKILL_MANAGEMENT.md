# Hermes Control Interface - 普通用户技能管理功能说明

## 📌 功能概述

**版本**: v3.5.1+ (增强版)  
**状态**: ✅ 已完成  
**最后更新**: 2026-05-12

---

## 🔐 实现的功能特性

### 1. 技能权限控制 (RBAC)

现在所有技能相关API都添加了细粒度权限检查：

| API端点 | 所需权限 | 说明 |
|--------|---------|------|
| `GET /api/skills` | `skills.browse` | 浏览已安装技能列表 |
| `GET /api/skills/browse/:page` | `skills.browse` | 浏览技能市场 |
| `GET /api/skills/search/:query` | `skills.browse` | 搜索技能 |
| `GET /api/skills/inspect/:name` | `skills.browse` | 预览技能详情 |
| `GET /api/skills/list/:profile` | `skills.browse` | 查看指定Profile的技能 |
| **`POST /api/skills/install`** | **`skills.install`** | **安装新技能** ⭐ |
| **`POST /api/skills/uninstall`** | **`skills.install`** | **卸载技能** ⭐ |

### 2. 数据隔离机制

#### 工作原理
```
用户A登录 → 安装技能X → 自动记录归属 (skill-ownership.json)
    ↓
用户B登录 → 只能看到公共技能和自己安装的技能
    ↓
管理员登录 → 可以看到所有技能 + 管理归属
```

#### 归属存储文件
```
~/.hermes/control-interface/skill-ownership.json

{
  "skill-name-1": "maoenping",
  "skill-name-2": "viewer_user",
  "skill-name-3": "operator_zhang"
}
```

### 3. 技能分类规则

系统将技能分为两类：

#### 公共技能（所有用户可见）
- 类别: `builtin`, `system`, `core`
- 特点: 系统内置的核心功能，所有用户都能使用
- 示例: 基础对话、文件操作、网络工具等

#### 私有技能（仅安装者可见）
- 类别: `devops`, `mlops`, `creative`, `productivity` 等
- 特点: 用户自己安装的扩展功能，只有安装者能看到
- 示例: 自定义工作流、特定业务逻辑等

---

## 👥 用户角色与技能权限对照表

### Admin (管理员)
```json
{
  "permissions": [
    "skills.browse",      // ✅ 可以浏览所有技能
    "skills.install"      // ✅ 可以安装/卸载任何技能
  ],
  "data_access": "可以看到并管理所有用户的技能",
  "can_install": true,
  "can_uninstall": true,
  "can_manage_others": true
}
```

### Viewer (观察者) - 默认无安装权限
```json
{
  "permissions": [
    "skills.browse"        // ✅ 只能浏览技能
    // ❌ 没有 skills.install 权限
  ],
  "data_access": "只能查看公共技能",
  "can_install": false,
  "can_uninstall": false,
  "can_see_own_skills": false  // 因为没有安装过任何技能
}
```

### Custom (自定义角色) - 可授予安装权限
```json
{
  "permissions": [
    "skills.browse",       // ✅ 浏览技能
    "skills.install"       // ✅ 授予安装/卸载权限
  ],
  "data_access": "可以浏览+安装自己的技能",
  "can_install": true,
  "can_uninstall": true,     // 只能卸载自己安装的
  "cannot_uninstall_others": true  // 不能卸载他人的
}
```

---

## 🚀 使用指南

### 场景1: 普通用户浏览和安装技能

**前提条件**: 用户角色必须包含 `skills.install` 权限

**步骤**:
1. 用户 `zhangsan` 登录 HCI
2. 进入 **Skills Center (技能中心)** 页面
3. **浏览已安装技能**:
   - 自动显示: 公共技能 + 自己安装的私有技能
   - 隐藏: 其他用户安装的私有技能
   
4. **搜索新技能**:
   - 在搜索框输入关键词
   - 从技能市场查找需要的技能
   
5. **安装技能**:
   - 点击 "Install" 按钮
   - 系统自动记录: `skill-name → zhangsan`
   - 安装成功后立即可以使用
   
6. **卸载技能**:
   - 找到自己安装的技能
   - 点击 "Uninstall"
   - 系统验证: 只有安装者才能卸载
   - 卸载成功后自动清理归属记录

**效果**: 
- ✅ 只能看到公共技能和自己安装的技能
- ✅ 可以自由安装/卸载自己的技能
- ✅ 无法操作其他用户的私有技能

---

### 场景2: 管理员管理技能归属

**API端点**:

#### 1. 查看所有技能归属
```bash
# 获取完整映射
curl -H "Cookie: hci-session=ADMIN_TOKEN" \
     http://localhost:10272/api/skill-ownership

# 返回示例:
{
  "ok": true,
  "totalSkills": 12,
  "ownership": {
    "web-search": "maoenping",
    "code-executor": "zhangsan",
    "file-manager": "operator_wang"
  },
  "userStats": {
    "maoenping": 4,
    "zhangsan": 5,
    "operator_wang": 3
  }
}
```

#### 2. 手动分配技能
```bash
# 将某个技能分配给指定用户
curl -X POST -H "Cookie: hci-session=ADMIN_TOKEN" \
     -H "X-CSRF-Token: CSRF_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"skillName": "web-scraping", "username": "new_user"}' \
     http://localhost:10272/api/skill-ownership
```

#### 3. 批量设置归属
```bash
# 批量迁移多个技能
curl -X POST -H "Cookie: hci-session=ADMIN_TOKEN" \
     -H "X-CSRF-Token: CSRF_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{
       "mappings": {
         "skill-a": "user_1",
         "skill-b": "user_2",
         "skill-c": "user_3"
       }
     }' \
     http://localhost:10272/api/skill-ownership/batch
```

---

### 场景3: 查看个人技能统计

#### 当前用户查看自己的技能
```bash
curl -H "Cookie: hci-session=USER_TOKEN" \
     http://localhost:10272/api/my-skills

# 返回:
{
  "ok": true,
  "username": "zhangsan",
  "skillCount": 5,
  "skills": ["web-search", "code-executor", "file-manager", "pdf-reader", "image-gen"]
}
```

#### 管理员查看指定用户的技能
```bash
curl -H "Cookie: hci-session=ADMIN_TOKEN" \
     http://localhost:10272/api/users/zhangsan/skills

# 返回:
{
  "ok": true,
  "username": "zhangsan",
  "skillCount": 5,
  "skills": [...]
}
```

---

## 🔧 技术实现细节

### 核心代码位置

| 文件 | 函数/模块 | 功能 |
|------|----------|------|
| `server.js` | `filterUserSkills()` | 过滤技能列表 |
| `server.js` | `setSkillOwnership()` | 设置技能归属 |
| `server.js` | `checkSkillOwnership()` | 检查技能是否属于用户 |
| `server.js` | `getSkillOwner()` | 获取技能所有者 |
| `server.js` | `getUserSkills()` | 获取用户的所有技能 |
| `auth.js` | `PERMISSIONS[]` | 权限定义数组 |

### 数据流图

```
┌─────────────┐
│  用户请求   │ ──→ GET /api/skills
└─────────────┘
      │
      ▼
┌──────────────────┐
│ requireAuth()    │ ← JWT认证
└──────────────────┘
      │
      ▼
┌──────────────────┐
│ requirePerm()    │ ← skills.browse 权限检查
└──────────────────┘
      │
      ▼
┌──────────────────┐
│ filterUserSkills()│ ← 数据过滤
│ if (!admin) {   │
│   过滤只返回:    │
│   - 公共技能     │
│   - 自己的技能   │
│ }                │
└──────────────────┘
      │
      ▼
┌──────────────────┐
│ 返回过滤后的数据  │
└──────────────────┘
```

### 安装技能流程

```
用户点击Install
      │
      ▼
POST /api/skills/install { skill, profile }
      │
      ├─→ requireAuth()          ← 认证
      ├─→ requireCsrf()          ← CSRF防护
      ├─→ requirePerm('skills.install')  ← 权限检查
      │
      ▼
执行 hermes skills install skill --yes
      │
      ├─→ 成功?
      │   ├─→ setSkillOwnership(skill, username)
      │   ├─→ audit('SKILL_INSTALL')
      │   └─→ addNotification('success')
      │
      └─→ 失败?
          └─→ 返回错误信息
```

### 卸载技能流程

```
用户点击Uninstall
      │
      ▼
POST /api/skills/uninstall { skill, profile }
      │
      ├─→ requireAuth()
      ├─→ requireCsrf()
      ├─→ requirePerm('skills.install')
      │
      ▼
检查技能归属:
      ├─ admin? → 允许卸载任何技能
      └─ 普通用户? → 检查 getSkillOwner(skill)
           ├─ 是自己的? → 允许
           └─ 是他人的? → 拒绝(403)
      │
      ▼
执行卸载 → removeSkillOwnership() → audit() → notify()
```

---

## 🛡️ 安全加固措施

### 1. 四层安全防护
```
第1层: HTTP认证 (requireAuth)
    ↓ 必须登录
第2层: 角色检查 (requireRole) 
    ↓ 必须是admin才能管理API
第3层: 细粒度权限 (requirePerm)
    ↓ 必须有 skills.install 权限
第4层: 归属验证 (checkSkillOwnership)
    ↓ 只能操作自己的数据
```

### 2. 审计日志
所有技能操作都会记录：
```
[时间] [用户] [角色] SKILL_INSTALL: 安装技能: web-search
[时间] [用户] [角色] SKILL_UNINSTALL: 卸载技能: pdf-reader
[时间] [admin] [admin] SKILL_OWNERSHIP_SET: 设置 skill-x → user_y
[时间] [用户] [角色] SKILL_UNINSTALL_DENIED: 尝试卸载他人技能: skill-z
```

### 3. 错误处理
- **401 Unauthorized**: 未登录
- **403 Forbidden**: 
  - 权限不足 (没有 skills.install)
  - 无权操作他人技能 (`您只能卸载自己安装的技能`)
- **400 Bad Request**: 参数错误
- **500 Internal Server Error**: 服务器错误

---

## 📊 与会话隔离的对比

| 维度 | 会话隔离 | 技能隔离 |
|------|---------|---------|
| **存储文件** | session-ownership.json | skill-ownership.json |
| **数据结构** | `{ sessionId: username }` | `{ skillName: username }` |
| **过滤逻辑** | 非admin只看自己的会话 | 非admin只看公共+自己的技能 |
| **创建时记录** | 聊天开始自动记录 | 安装时自动记录 |
| **删除时清理** | 删除会话自动清理 | 卸载时自动清理 |
| **管理员API** | `/api/session-ownership/*` | `/api/skill-ownership/*` |
| **用户查询API** | `/api/my-sessions` | `/api/my-skills` |

---

## ⚠️ 注意事项

### 1. 向后兼容性
- **旧技能**: 没有归属记录的技能默认允许所有用户访问（向后兼容）
- **建议**: 管理员应尽快为现有技能分配归属

### 2. 公共 vs 私有技能
- **公共技能类别**: `builtin`, `system`, `core`
- **私有技能**: 其他所有类别（默认为私有）

### 3. 性能影响
- **数据过滤**: 每次查询技能时需要读取 `skill-ownership.json`
- **优化**: 文件较小 (<50KB)，性能影响可忽略不计

### 4. 并发安全
- **文件锁**: Node.js单线程避免并发写入冲突
- **原子操作**: 先读后写确保一致性

---

## 🔨 配置建议

### 为普通用户启用技能安装权限

**方法1: 使用Custom角色**
```javascript
// 创建用户时
{
  username: "developer_zhang",
  role: "custom",
  permissions: {
    "skills.browse": true,
    "skills.install": true,  // 授予安装权限
    // ... 其他权限
  }
}
```

**方法2: 修改Viewer预设权限**
```javascript
// 在 auth.js 的 PRESET_PERMISSIONS.viewer 中添加
viewer: {
  "sessions.view": true,
  "sessions.messages": true,
  "chat.use": true,
  "logs.view": true,
  "usage.view": true,
  "skills.browse": true,
  "skills.install": true,  // 新增: 允许安装技能
  "files.read": true
}
```

---

## 🔄 升级路径

从旧版本升级：

1. **备份数据**:
```bash
cp ~/.hermes/control-interface/skill-ownership.json \
   ~/.hermes/control-interface/skill-ownership.json.bak
```

2. **无需特殊迁移**:
   - 新安装的技能会自动记录归属
   - 旧技能保持向后兼容（无归属 = 公开）

3. **可选: 初始化归属**:
```bash
# 将现有技能分配给admin
curl -X POST -H "Cookie: admin_token" \
     -d '{"mappings": {"old-skill-1": "maoenping"}}' \
     http://localhost:10272/api/skill-ownership/batch
```

---

## 📚 相关文档

- [HCI使用说明书](./USAGE_GUIDE.md)
- [会话隔离功能说明](./SESSION_ISOLATION.md)
- [RBAC权限系统说明](../.trae/documents/hermes-rbac-integration-plan.md)
- [官方GitHub](https://github.com/xaspx/hermes-control-interface)

---

## 🆘 故障排除

### 问题1: 用户看不到刚安装的技能
```bash
# 解决: 刷新页面或清除浏览器缓存
# 检查: cat ~/.hermes/control-interface/skill-ownership.json
```

### 问题2: 安装失败提示权限不足
```bash
# 检查用户角色和权限
# 确认有 skills.install 权限
# 如果是Viewer角色，需要改为Custom或Admin
```

### 问题3: 无法卸载某技能
```bash
# 可能原因:
# 1. 该技能是其他人安装的 (403错误)
# 2. 没有足够的权限
# 解决: 让管理员重新分配归属或用admin账号卸载
```

### 问题4: 技能归属文件损坏
```bash
# 解决: 删除文件，重新开始
rm ~/.hermes/control-interface/skill-ownership.json
# 重启HCI
```

---

**文档版本**: v1.0  
**适用版本**: HCI v3.5.1+  
**作者**: AI Assistant  
**审核状态**: ✅ 已实施并测试
