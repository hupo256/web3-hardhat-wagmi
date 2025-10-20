# Hardhat DApp 项目

一个完整的以太坊 DApp 项目，使用 Hardhat 作为开发框架，React + TypeScript + Vite 作为前端，集成 RainbowKit 和 Wagmi 进行钱包连接和区块链交互。

## 🚀 项目特性

- **智能合约开发**: 使用 Hardhat 框架，支持 Solidity 0.8.24
- **前端界面**: React 19 + TypeScript + Vite 构建的现代化 Web 应用
- **钱包集成**: RainbowKit + Wagmi 提供无缝的钱包连接体验
- **本地区块链**: 支持 Hardhat 本地网络开发
- **合约部署**: 自动化部署脚本，支持单个或批量部署
- **类型安全**: 完整的 TypeScript 支持，包括合约类型生成

## 📁 项目结构

```
hardhat/
├── contracts/              # 智能合约源码
│   ├── Counter.sol        # 计数器合约
│   ├── ETHCounter.sol     # 带 ETH 功能的计数器合约
│   ├── SimpleStorage.sol  # 简单存储合约
│   └── Lock.sol           # 锁定合约
├── frontend/              # React 前端应用
│   ├── src/
│   │   ├── components/    # React 组件
│   │   ├── contracts/     # 合约 ABI 和地址
│   │   └── App.tsx        # 主应用组件
│   └── package.json       # 前端依赖
├── scripts/               # 部署脚本
│   ├── deploy.ts          # 单个合约部署
│   └── deployAll.ts       # 批量合约部署
├── test/                  # 测试文件
├── hardhat.config.ts      # Hardhat 配置
└── package.json           # 项目依赖
```

## 🛠️ 智能合约

### Counter.sol

基础的计数器合约，提供以下功能：

- `current()`: 获取当前计数值
- `increment()`: 增加计数
- `decrement()`: 减少计数
- `reset()`: 重置计数到初始值 (123)

### ETHCounter.sol

增强版计数器合约，额外支持 ETH 操作：

- 所有 Counter 合约的功能
- `receive()`: 接收 ETH 存款
- `withdrawETH()`: 提取 ETH
- `getContractBalance()`: 获取合约 ETH 余额
- `setETHBalance()`: 设置账户余额（测试用）

### SimpleStorage.sol

简单存储合约：

- `store(uint256)`: 存储数值
- `retrieve()`: 获取存储的数值
- 初始值: 333

### Lock.sol

锁定合约：

- `getValue()`: 获取当前值
- `setValue(uint256)`: 设置值
- `increment()`: 增加值
- `decrement()`: 减少值

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- npm 或 pnpm

### 安装依赖

```bash
# 安装项目依赖
npm install

# 安装前端依赖
npm --prefix frontend install
```

### 启动本地开发环境

1. **启动 Hardhat 本地网络**

```bash
npm run node
```

2. **部署智能合约**

```bash
# 部署所有合约
npm run deploy:all

# 或部署单个合约
npm run deploy:local
```

3. **启动前端开发服务器**

```bash
npm run dev
```

4. **访问应用**
   打开浏览器访问 `http://localhost:5173`

## 📝 可用脚本

### 智能合约相关

```bash
npm run build          # 编译智能合约
npm run compile        # 编译智能合约
npm run clean          # 清理编译缓存
npm run test           # 运行测试
npm run node           # 启动本地 Hardhat 节点
npm run deploy:local   # 部署到本地网络
npm run deploy:all     # 部署所有合约到本地网络
```

### 前端相关

```bash
npm run dev            # 启动前端开发服务器
```

### 代码格式化

```bash
npm run format         # 格式化代码
npm run format:check   # 检查代码格式
```

## 🔧 配置说明

### Hardhat 配置

- **Solidity 版本**: 0.8.24
- **优化器**: 启用，运行 200 次
- **网络**: 支持 Hardhat 本地网络 (chainId: 31337)

### 前端配置

- **框架**: React 19 + TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS
- **钱包**: RainbowKit + Wagmi
- **区块链交互**: Viem

## 🌐 网络配置

项目默认配置为本地开发网络：

- **网络名称**: Anvil (Hardhat)
- **Chain ID**: 31337
- **RPC URL**: http://127.0.0.1:8545
- **WebSocket**: ws://127.0.0.1:8545

## 💡 使用指南

### 连接钱包

1. 点击页面上的 "Connect Wallet" 按钮
2. 选择你的钱包（MetaMask、WalletConnect 等）
3. 确认连接

### 与合约交互

1. 确保已连接到本地网络
2. 使用页面上的按钮与 Counter 合约交互：
   - **读取当前值**: 获取合约中的当前计数值
   - **增加**: 执行 increment() 函数
   - **减少**: 执行 decrement() 函数
   - **重置**: 执行 reset() 函数

### 部署新合约

1. 在 `contracts/` 目录下创建新的 `.sol` 文件
2. 运行 `npm run deploy:all` 部署所有合约
3. 或使用 `file=YourContractName npm run deploy:local` 部署特定合约

## 🧪 测试

运行智能合约测试：

```bash
npm run test
```

## 📦 依赖说明

### 主要依赖

- **Hardhat**: 以太坊开发框架
- **OpenZeppelin**: 安全的智能合约库
- **Ethers.js**: 以太坊 JavaScript 库
- **TypeChain**: TypeScript 类型生成

### 前端依赖

- **React**: UI 框架
- **Vite**: 构建工具
- **Wagmi**: React Hooks for Ethereum
- **RainbowKit**: 钱包连接组件
- **Tailwind CSS**: 样式框架

## 🔍 故障排除

### 常见问题

1. **合约部署失败**
   - 确保 Hardhat 节点正在运行
   - 检查合约代码是否有语法错误

2. **前端无法连接钱包**
   - 确保 MetaMask 或其他钱包已安装
   - 检查网络配置是否正确

3. **交易失败**
   - 确保账户有足够的 ETH
   - 检查合约函数调用参数

### 调试技巧

- 使用 `console.log` 在合约中添加调试信息
- 查看浏览器开发者工具的网络和控制台标签
- 使用 Hardhat 的调试功能

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 📞 支持

如有问题，请创建 Issue 或联系维护者。

---

**注意**: 这是一个开发环境项目，请勿在生产环境中使用未经审计的智能合约。
