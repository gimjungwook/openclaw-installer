# 🦞 OpenClaw Installer

<div align="center">

**The easiest way to set up OpenClaw AI Assistant**

[English](#english) | [한국어](#한국어)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Electron](https://img.shields.io/badge/Electron-191970?logo=electron&logoColor=white)](https://www.electronjs.org/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

</div>

---

## English

### What is this?

OpenClaw Installer is a graphical setup wizard that makes it incredibly easy to configure [OpenClaw](https://github.com/openclaw/openclaw) - a powerful AI assistant that runs locally and connects to your favorite messaging apps.

**No command line knowledge required.** Just download, run, and follow the steps.

### Features

- 🎯 **Step-by-step wizard** - Guided setup process
- 🌐 **Multi-language** - English and Korean support
- 🔑 **API key setup** - Easy configuration for Anthropic, OpenAI, and OpenRouter
- 📱 **Channel configuration** - Set up Telegram, Discord, or Signal
- 🧠 **Model selection** - Choose your preferred AI model
- ⚙️ **Advanced options** - Workspace, port, Notion integration
- 🚀 **One-click start** - Launch OpenClaw gateway directly from the app

### Installation

#### Download

Download the latest release for your platform:

| Platform | Download |
|----------|----------|
| Windows | [openclaw-installer-win.exe](#) |
| macOS | [openclaw-installer-mac.dmg](#) |
| Linux | [openclaw-installer-linux.AppImage](#) |

#### Build from source

```bash
# Clone the repository
git clone https://github.com/jungwook-kim/openclaw-installer.git
cd openclaw-installer

# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build
```

### Usage

1. **Launch the installer**
2. **Select your AI provider** (Anthropic recommended)
3. **Enter your API key** ([Get one here](https://console.anthropic.com/settings/keys))
4. **Choose your messaging channel** (Telegram, Discord, Signal)
5. **Configure the channel** (bot token, user ID)
6. **Select your model** (Sonnet for speed, Opus for power)
7. **Optional: Advanced settings** (workspace, Notion)
8. **Start OpenClaw!**

### Screenshots

<details>
<summary>Click to expand</summary>

| Welcome | Provider Selection | API Key |
|---------|-------------------|---------|
| ![Welcome](docs/screenshots/welcome.png) | ![Provider](docs/screenshots/provider.png) | ![API Key](docs/screenshots/apikey.png) |

</details>

---

## 한국어

### 이게 뭐예요?

OpenClaw Installer는 [OpenClaw](https://github.com/openclaw/openclaw)를 쉽게 설정할 수 있는 그래픽 설치 마법사입니다. OpenClaw는 로컬에서 실행되며 텔레그램, 디스코드 등 메시징 앱과 연결되는 강력한 AI 어시스턴트입니다.

**명령어 입력 필요 없음.** 다운로드하고, 실행하고, 단계를 따라가기만 하면 됩니다.

### 기능

- 🎯 **단계별 마법사** - 가이드가 있는 설정 과정
- 🌐 **다국어 지원** - 영어와 한국어 지원
- 🔑 **API 키 설정** - Anthropic, OpenAI, OpenRouter 쉽게 설정
- 📱 **채널 설정** - 텔레그램, 디스코드, 시그널 설정
- 🧠 **모델 선택** - 원하는 AI 모델 선택
- ⚙️ **고급 옵션** - 워크스페이스, 포트, 노션 연동
- 🚀 **원클릭 시작** - 앱에서 바로 OpenClaw 게이트웨이 실행

### 설치

#### 다운로드

플랫폼에 맞는 최신 버전을 다운로드하세요:

| 플랫폼 | 다운로드 |
|--------|----------|
| Windows | [openclaw-installer-win.exe](#) |
| macOS | [openclaw-installer-mac.dmg](#) |
| Linux | [openclaw-installer-linux.AppImage](#) |

#### 소스에서 빌드

```bash
# 레포지토리 클론
git clone https://github.com/jungwook-kim/openclaw-installer.git
cd openclaw-installer

# 의존성 설치
npm install

# 개발 모드 실행
npm run dev

# 프로덕션 빌드
npm run build
```

### 사용법

1. **인스톨러 실행**
2. **AI 제공자 선택** (Anthropic 추천)
3. **API 키 입력** ([여기서 발급](https://console.anthropic.com/settings/keys))
4. **메시징 채널 선택** (텔레그램, 디스코드, 시그널)
5. **채널 설정** (봇 토큰, 사용자 ID)
6. **모델 선택** (빠름: Sonnet, 강력: Opus)
7. **선택: 고급 설정** (워크스페이스, 노션)
8. **OpenClaw 시작!**

---

## Tech Stack

- **Framework**: Electron + Vite
- **UI**: React + TypeScript
- **Styling**: Tailwind CSS
- **i18n**: react-i18next

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see [LICENSE](LICENSE) for details.

## Credits

- [OpenClaw](https://github.com/openclaw/openclaw) - The AI assistant this installer configures
- Built with ❤️ by [Jungwook Kim](https://github.com/jungwook-kim)
