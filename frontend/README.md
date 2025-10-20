# DApp 前端应用

这是一个基于 React + TypeScript + Vite 构建的以太坊 DApp 前端应用，集成了 RainbowKit 和 Wagmi 进行钱包连接和区块链交互。

## 🚀 技术栈

- **React 19**: 最新的 React 框架
- **TypeScript**: 类型安全的 JavaScript
- **Vite**: 快速的构建工具和开发服务器
- **Tailwind CSS**: 实用优先的 CSS 框架
- **Wagmi**: React Hooks for Ethereum
- **RainbowKit**: 钱包连接组件库
- **Viem**: 轻量级的以太坊库

## 📁 项目结构

```
frontend/
├── src/
│   ├── components/          # React 组件
│   │   └── WalletConnection.tsx  # 钱包连接组件
│   ├── contracts/           # 智能合约 ABI 和地址
│   │   ├── Counter.json
│   │   ├── ETHCounter.json
│   │   ├── Lock.json
│   │   └── SimpleStorage.json
│   ├── App.tsx              # 主应用组件
│   ├── main.tsx             # 应用入口
│   ├── wagmi.config.ts      # Wagmi 配置
│   └── localChain.ts        # 本地链配置
├── public/                  # 静态资源
├── index.html               # HTML 模板
└── package.json             # 依赖配置
```

## 🛠️ 主要功能

### 钱包连接

- 支持多种钱包（MetaMask、WalletConnect 等）
- 自动网络检测和切换
- 连接状态显示

### 智能合约交互

- 读取合约状态
- 执行合约函数
- 实时余额显示
- 交易状态反馈

### 用户界面

- 响应式设计
- 现代化 UI 组件
- 实时数据更新
- 错误处理和用户反馈

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 📝 可用脚本

```bash
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run lint         # 运行 ESLint 检查
npm run preview      # 预览生产构建
```

## 🔧 配置说明

### Wagmi 配置

项目配置了本地 Hardhat 网络：

- **Chain ID**: 31337
- **RPC URL**: http://127.0.0.1:8545
- **WebSocket**: ws://127.0.0.1:8545

### 合约集成

- 合约 ABI 和地址自动从部署脚本生成
- 支持多个合约同时交互
- 类型安全的合约调用

## 💡 使用指南

### 连接钱包

1. 点击页面上的 "Connect Wallet" 按钮
2. 选择你的钱包
3. 确认连接和网络切换

### 与合约交互

1. 确保已连接到正确的网络
2. 使用界面上的按钮与智能合约交互
3. 查看实时更新的数据和状态

### 开发新功能

1. 在 `src/components/` 中创建新组件
2. 在 `src/contracts/` 中添加新的合约 ABI
3. 更新 `App.tsx` 集成新功能

## 🎨 样式指南

项目使用 Tailwind CSS 进行样式管理：

```tsx
// 按钮样式示例
<button className="rounded bg-blue-500 px-3 py-1 hover:bg-blue-600 disabled:opacity-50">
  点击我
</button>

// 卡片样式示例
<div className="rounded-lg border border-blue-200 bg-blue-50 p-3">
  内容
</div>
```

## 🔍 开发技巧

### 添加新的合约交互

1. 确保合约已部署并生成 ABI
2. 导入合约配置：

```tsx
import contractMeta from "./contracts/YourContract.json";
const CONTRACT_ADDRESS = (contractMeta as { address: `0x${string}` }).address;
const ABI = (contractMeta as { abi: unknown }).abi;
```

3. 使用 Wagmi hooks：

```tsx
const { data, refetch } = useReadContract({
  address: CONTRACT_ADDRESS,
  abi: ABI,
  functionName: "yourFunction",
});
```

### 错误处理

```tsx
const { writeContractAsync, isPending, isError, error } = useWriteContract();

// 在 UI 中显示错误
{
  isError && <div className="rounded bg-red-100 p-2 text-red-700">错误: {error?.message}</div>;
}
```

## 🧪 测试

### 运行 Lint 检查

```bash
npm run lint
```

### 类型检查

TypeScript 会在开发过程中自动进行类型检查。

## 📦 依赖说明

### 核心依赖

- `react`: React 框架
- `react-dom`: React DOM 渲染
- `wagmi`: 以太坊 React Hooks
- `@rainbow-me/rainbowkit`: 钱包连接 UI
- `viem`: 以太坊库
- `@tanstack/react-query`: 数据获取和缓存

### 开发依赖

- `vite`: 构建工具
- `typescript`: TypeScript 支持
- `tailwindcss`: CSS 框架
- `eslint`: 代码检查
- `@vitejs/plugin-react`: Vite React 插件

## 🔧 自定义配置

### 添加新的网络

在 `wagmi.config.ts` 中添加新的链配置：

```tsx
const newChain = {
  id: 12345,
  name: "New Network",
  nativeCurrency: { name: "Token", symbol: "TKN", decimals: 18 },
  rpcUrls: { default: { http: ["https://rpc.example.com"] } },
} satisfies Chain;
```

### 修改主题

在 `tailwind.config.js` 中自定义 Tailwind 配置。

## 🚨 注意事项

1. **网络配置**: 确保前端配置的网络与 Hardhat 本地网络匹配
2. **合约地址**: 每次重新部署合约后，需要重新启动前端应用
3. **钱包连接**: 确保钱包已安装并配置正确的网络
4. **Gas 费用**: 本地网络通常不需要真实的 Gas 费用

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 📄 许可证

MIT License
