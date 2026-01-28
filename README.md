# 🔍 SolDebug - AI-Powered Solana Debugging Assistant

<div align="center">

![SolDebug Banner](./public/banner.png)

**Turn cryptic Solana errors into crystal-clear solutions with AI**  
将晦涩的 Solana 报错转化为清晰的解决方案

[🌐 Live Demo](https://soldebug.vercel.app) · [📹 Video Demo](#) · [🐛 Report Bug](https://github.com/yourusername/soldebug/issues)

</div>

---

## 🌟 What is SolDebug? | 什么是 SolDebug？

**English:**  
SolDebug is an AI-powered debugging assistant that helps Solana developers understand and fix errors faster. Whether you're struggling with Anchor errors, Solana transaction failures, or Rust compilation issues, SolDebug provides instant, human-readable explanations and actionable solutions.

**中文:**  
SolDebug 是一个 AI 驱动的调试助手，帮助 Solana 开发者更快地理解和修复错误。无论你遇到的是 Anchor 错误、Solana 交易失败还是 Rust 编译问题，SolDebug 都能提供即时可读的解释和可操作的解决方案。

---

## ✨ Key Features | 核心功能

### 🤖 **AI-Powered Analysis | AI 智能分析**
- Instant error interpretation using advanced AI
- 使用先进 AI 即时解释错误

### 📝 **Code Suggestions | 代码建议**
- Before/after code examples showing exactly what to change  
- 前后对比代码示例，准确告诉你需要修改什么

### 🎯 **Multi-Error Support | 多类型错误支持**
- ⚓ Anchor Framework errors
- ◎ Solana runtime errors
- 🦀 Rust compilation errors

### 💡 **Learn While Debugging | 边调试边学习**
- Understand root causes, not just symptoms
- 理解根本原因，而不仅仅是表面现象

### 🌐 **Bilingual Support | 双语支持**
- Full support for English and Chinese
- 完整支持英文和中文

---

## 🚀 Quick Start | 快速开始

### Prerequisites | 前置条件
- Node.js 16+ 
- npm or yarn

### Installation | 安装

```bash
# Clone the repository | 克隆仓库
git clone https://github.com/yourusername/soldebug.git
cd soldebug

# Install dependencies | 安装依赖
npm install

# Set up environment variables | 配置环境变量
cp .env.example .env.local
# Add your GROQ_API_KEY to .env.local

# Run development server | 启动开发服务器
npm run dev
```

Visit `http://localhost:3000` to see SolDebug in action!

---

## 💻 How to Use | 使用方法

1. **Select Error Type** | 选择错误类型  
   Choose between Anchor, Solana, or Rust errors

2. **Paste Your Error** | 粘贴错误信息  
   Copy and paste your error message from the terminal

3. **Analyze** | 分析  
   Click "Analyze Error" and let AI do the work

4. **Fix** | 修复  
   Follow the step-by-step instructions and code examples

---

## 🛠️ Tech Stack | 技术栈

- **Frontend:** Next.js 13 (App Router), React, TypeScript
- **Styling:** Tailwind CSS, Custom CSS Animations
- **AI:** Groq AI API (for error analysis)
- **Web3:** @solana/web3.js, @solana/wallet-adapter
- **Deployment:** Vercel

---

## 🎨 UI Highlights | UI 亮点

- **Cyber-IDE Theme** | 赛博 IDE 主题  
  VS Code-inspired interface with glassmorphism effects

- **3D Cyber Grid** | 3D 赛博网格  
  Animated perspective grids for a futuristic feel

- **Responsive Design** | 响应式设计  
  Works seamlessly on desktop, tablet, and mobile

---

## 📁 Project Structure | 项目结构

```
soldebug/
├── src/
│   ├── app/              # Next.js 13 app directory
│   │   ├── page.tsx      # Main page
│   │   ├── layout.tsx    # Root layout
│   │   └── globals.css   # Global styles
│   ├── components/       # React components
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── ErrorAnalyzer.tsx
│   │   ├── AnalysisResult.tsx
│   │   ├── FeatureGrid.tsx
│   │   └── Footer.tsx
│   ├── contexts/         # React contexts
│   │   └── LanguageContext.tsx
│   ├── utils/            # Utility functions
│   │   └── translations.ts
│   └── pages/            # Pages Router (API routes)
│       └── api/
│           └── analyze.ts
├── public/               # Static assets
└── package.json
```

---

## 🔐 Environment Variables | 环境变量

Create a `.env.local` file in the root directory:

```env
GROQ_API_KEY=your_groq_api_key_here
```

> **Note:** Get your free API key from [Groq Console](https://console.groq.com)

---

## 🤝 Contributing | 贡献

Contributions are welcome! | 欢迎贡献！

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🏆 Hackathon | 黑客松

This project was built for the **AI Vibe Hackathon** by [@trendsdotfun](https://twitter.com/trendsdotfun) and [@solana_zh](https://twitter.com/solana_zh).

本项目为 **AI Vibe 黑客松** 构建，由 [@trendsdotfun](https://twitter.com/trendsdotfun) 和 [@solana_zh](https://twitter.com/solana_zh) 举办。

**Track:** Consumer / 赛道：消费者应用

---

## 📄 License | 许可证

MIT License - see the [LICENSE](LICENSE) file for details

---

## 👨‍💻 Author | 作者

**Bruce Cao**  
- Twitter: [@your_twitter](https://twitter.com/your_twitter)
- GitHub: [@your_github](https://github.com/your_github)

---

## 🙏 Acknowledgments | 致谢

- Solana Foundation for the amazing blockchain platform
- Groq for the blazing-fast AI inference API
- The Solana developer community for inspiration

---

<div align="center">

**Made with 💜 for the Solana Community**

[⬆ Back to Top](#-soldebug---ai-powered-solana-debugging-assistant)

</div>
