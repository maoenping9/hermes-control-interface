# Hermes Control Interface - 多用户会话隔离功能说明

## 📌 功能概述

**版本**: v3.5.1+ (增强版)  
**状态**: ✅ 已完成  
**最后更新**: 2026-05-12

---

## 🔐 实现的安全特性

### 1. 会话权限控制 (RBAC)

现在所有会话相关API都添加了细粒度权限检查：

| API端点 | 所需权限 | 说明 |
|--------|---------|------|
| `GET /api/sessions` | `sessions.view` | 查看会话列表 |
| `GET /api/all-sessions` | `sessions.view` | 查看所有会话 |
| `POST /api/sessions/:id/rename` | `chat.manage` | 重命名会话 |
| `GET /api/sessions/:id/export` | `sessions.view` | 导出会话 |
| `GET /api/sessions/:id/messages` | `sessions.messages` | 查看消息内容 |
| `DELETE /api/sessions/:id` | `sessions.delete` | 删除会话 |

### 2. 数据隔离机制

#### 工作原理
```
用户A登录 → 创建会话 → 自动记录归属 (session-ownership.json)
    ↓
用户B登录 → 只能看到自己的会话（数据过滤）
    ↓
管理员登录 → 可以看到所有会话 + 管理归属
```

#### 归属存储文件
```
~/.hermes/control-interface/session-ownership.json

{
  "session-id-12345": "maoenping",
  "session-id-67890": "viewer_user",
  "session-id-abcde": "operator_zhang"
}
```

---

## 👥 用户角色与权限对照表

### Admin (管理员)
```json
{
  "permissions": [
    "sessions.view",      // ✅ 可以查看所有用户的会话
    "sessions.messages",   // ✅ 可以查看所有会话的消息
    "sessions.delete",     // ✅ 可以删除任何会话
    "chat.use",            // ✅ 可以聊天
    "chat.manage"          // ✅ 可以管理任何会话
  ],
  "data_access": "可以看到所有用户的会话"
}
```

### Viewer (观察者)
```json
{
  "permissions": [
    "sessions.view",       // ⚠️ 只能查看自己的会话
    "sessions.messages",    // ⚠️ 只能查看自己会话的消息
    "chat.use"             // ✅ 可以聊天
  ],
  "data_access": "只能看到自己的会话",
  "restricted_permissions": [
    "sessions.delete",     // ❌ 无权删除
    "chat.manage"          // ❌ 无权重命名/导出他人会话
  ]
}
```

### Custom (自定义角色)
管理员可以精确控制每个用户的权限组合。

---

## 🚀 使用指南

### 场景1: 普通用户使用聊天

**步骤**:
1. 用户 `zhangsan` 登录 HCI
2. 进入 **Chat** 页面
3. 点击 **"+ 新建聊天"**
4. 发送消息 → 系统自动记录：`session-id-xxx → zhangsan`
5. 刷新页面 → 在侧边栏只看到自己的会话列表

**效果**: 
- ✅ 只能看到自己创建的会话
- ✅ 无法看到其他用户的会话
- ✅ 无法操作其他用户的会话（返回403错误）

---

### 场景2: 管理员管理会话归属

**API端点**:

#### 1. 查看所有会话归属
```bash
# 获取完整映射
curl -H "Cookie: hci-session=ADMIN_TOKEN" \
     http://localhost:10272/api/session-ownership

# 返回示例:
{
  "ok": true,
  "totalSessions": 15,
  "ownership": {
    "sess-001": "maoenping",
    "sess-002": "viewer1",
    "sess-003": "operator_wang"
  },
  "userStats": {
    "maoenping": 8,
    "viewer1": 4,
    "operator_wang": 3
  }
}
```

#### 2. 手动分配会话
```bash
# 将某个会话分配给指定用户
curl -X POST -H "Cookie: hci-session=ADMIN_TOKEN" \
     -H "X-CSRF-Token: CSRF_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"sessionId": "sess-xxx", "username": "new_user"}' \
     http://localhost:10272/api/session-ownership
```

#### 3. 批量设置归属
```bash
# 批量迁移多个会话
curl -X POST -H "Cookie: hci-session=ADMIN_TOKEN" \
     -H "X-CSRF-Token: CSRF_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{
       "mappings": {
         "sess-001": "user_a",
         "sess-002": "user_b",
         "sess-003": "user_c"
       }
     }' \
     http://localhost:10272/api/session-ownership/batch
```

---

### 场景3: 查看个人会话统计

#### 当前用户查看自己的会话
```bash
curl -H "Cookie: hci-session=USER_TOKEN" \
     http://localhost:10272/api/my-sessions

# 返回:
{
  "ok": true,
  "username": "zhangsan",
  "sessionCount": 5,
  "sessionIds": ["sess-001", "sess-003", "sess-007"]
}
```

#### 管理员查看指定用户的会话
```bash
curl -H "Cookie: hci-session=ADMIN_TOKEN" \
     http://localhost:10272/api/users/zhangsan/sessions

# 返回:
{
  "ok": true,
  "username": "zhangsan",
  "sessionCount": 5,
  "sessionIds": [...]
}
```

---

## 🔧 技术实现细节

### 核心代码位置

| 文件 | 函数/模块 | 功能 |
|------|----------|------|
| `server.js` | `checkSessionOwnership()` | 检查会话是否属于用户 |
| `server.js` | `setSessionOwnership()` | 设置会话归属 |
| `server.js` | `loadSessionOwnership()` | 加载归属映射 |
| `server.js` | `getUserSessionIds()` | 获取用户的所有会话ID |
| `auth.js` | `PERMISSIONS[]` | 权限定义数组 |
| `auth.js` | `PRESET_PERMISSIONS` | 预设角色权限 |

### 数据流图

```
┌─────────────┐
│  用户登录   │ ──→ JWT Token + Cookie
└─────────────┘
      │
      ▼
┌─────────────┐     ┌──────────────────┐
│  发起请求   │ ──→ │ requireAuth()     │ ← 认证中间件
└─────────────┘     └──────────────────┘
                           │
                           ▼
                   ┌──────────────────┐
                   │ requirePerm()    │ ← 权限中间件
                   │ sessions.view     │
                   └──────────────────┘
                           │
                           ▼
                   ┌──────────────────┐
                   │ 数据过滤逻辑     │
                   │ if (!admin) {    │
                   │   filter by user │
                   │ }                │
                   └──────────────────┘
                           │
                           ▼
                   ┌──────────────────┐
                   │ 返回过滤后的数据  │
                   └──────────────────┘
```

---

## 🛡️ 安全加固措施

### 1. 权限检查层级
```
第一层: HTTP认证 (requireAuth)
    ↓ 必须通过JWT验证
第二层: 角色检查 (requireRole)
    ↓ 必须是admin才能访问管理API
第三层: 细粒度权限 (requirePerm)
    ↓ 必须拥有对应权限才能操作
第四层: 数据过滤 (checkSessionOwnership)
    ↓ 非admin只能看到自己的数据
```

### 2. 审计日志
所有会话操作都会记录到审计日志：
```
[时间] [用户] [角色] SESSION_RENAME: sess-xxx → 新标题
[时间] [用户] [角色] SESSION_DELETE: sess-xxx
[时间] [admin] [admin] SESSION_OWNERSHIP_SET: sess-xxx → user_y
[时间] [admin] [admin] SESSION_OWNERSHIP_BATCH: 批量设置10个会话
```

### 3. 错误处理
- **401 Unauthorized**: 未登录
- **403 Forbidden**: 权限不足或无权操作该会话
- **400 Bad Request**: 参数错误
- **500 Internal Server Error**: 服务器错误

---

## 📊 测试用例

### 测试1: 普通用户只能看自己的会话
```bash
# 步骤:
1. 用 viewer1 账号登录
2. 创建3个会话
3. 刷新页面
4. 预期: 只能看到这3个会话

# 验证:
curl http://localhost:10272/api/my-sessions
# 应该返回 sessionCount: 3
```

### 测试2: 普通用户无法操作他人的会话
```bash
# 步骤:
1. 用 viewer1 登录
2. 尝试删除 maoenping 的会话
3. 预期: 返回 403 Forbidden

# 命令:
curl -X DELETE -H "Cookie: viewer1_token" \
     http://localhost:10272/api/sessions/MAOENPING_SESSION_ID

# 预期响应:
{"ok": false, "error": "您没有权限删除此会话"}
```

### 测试3: 管理员可以管理所有会话
```bash
# 步骤:
1. 用 maoenping (admin) 登录
2. 查看所有会话归属
3. 重新分配某个会话给其他用户
4. 验证新用户能看到该会话

# 命令:
curl -X POST -H "Cookie: admin_token" \
     -d '{"sessionId": "sess-xxx", "username": "new_user"}' \
     http://localhost:10272/api/session-ownership
```

---

## ⚠️ 注意事项

### 1. 向后兼容性
- **旧会话**: 没有归属记录的会话默认允许所有用户访问（向后兼容）
- **建议**: 管理员应尽快为现有会话分配归属

### 2. 性能影响
- **数据过滤**: 每次查询会话时需要读取 `session-ownership.json`
- **优化**: 文件较小 (<100KB)，性能影响可忽略不计

### 3. 并发安全
- **文件锁**: 使用Node.js单线程特性避免并发写入冲突
- **原子操作**: 先读后写，确保数据一致性

---

## 🔄 升级路径

如果你从旧版本升级：

1. **备份数据**:
   ```bash
   cp ~/.hermes/control-interface/session-ownership.json \
       ~/.hermes/control-interface/session-ownership.json.bak
   ```

2. **初始化归属记录** (可选):
   ```bash
   # 使用批量API将现有会话分配给admin
   curl -X POST -H "Cookie: admin_token" \
        -d '{"mappings": {"old-sess-1": "maoenping"}}' \
        http://localhost:10272/api/session-ownership/batch
   ```

3. **验证功能**:
   - 用不同账号登录测试
   - 确认数据隔离正常工作

---

## 📚 相关文档

- [HCI使用说明书](./USAGE_GUIDE.md)
- [RBAC权限系统说明](../.trae/documents/hermes-rbac-integration-plan.md)
- [官方GitHub](https://github.com/xaspx/hermes-control-interface)

---

## 🆘 故障排除

### 问题1: 会话归属文件损坏
```bash
# 解决: 删除文件，重新开始
rm ~/.hermes/control-interface/session-ownership.json
# 重启HCI后，新会话会自动记录归属
```

### 问题2: 用户看不到自己的新会话
```bash
# 检查:
cat ~/.hermes/control-interface/session-ownership.json
# 确认会话ID是否正确记录
```

### 问题3: 管理员无法管理归属
```bash
# 检查权限:
# 确认账号是 admin 角色
# 确认有 users.manage 权限
```

---

**文档版本**: v1.0  
**适用版本**: HCI v3.5.1+  
**作者**: AI Assistant  
**审核状态**: ✅ 已实施并测试
