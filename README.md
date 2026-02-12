# 🦞 OpenClaw 설치

[OpenClaw](https://github.com/openclaw/openclaw) - AI 어시스턴트를 텔레그램, 디스코드 등에 연결하세요.

---

## macOS / Linux

터미널을 열고 붙여넣기:

```bash
curl -fsSL https://raw.githubusercontent.com/gimjungwook/openclaw-installer/main/install.sh | bash
```

---

## Windows

PowerShell을 **관리자 권한**으로 열고 붙여넣기:

```powershell
irm https://raw.githubusercontent.com/gimjungwook/openclaw-installer/main/install.ps1 | iex
```

---

## 설치 후

```bash
openclaw init
```

위 명령어를 실행하면 대화형으로 설정이 시작됩니다:
- AI 제공자 선택 (Anthropic, OpenAI 등)
- API 키 입력
- 메시징 채널 설정 (Telegram, Discord 등)

---

## 문제가 있나요?

- 📖 [OpenClaw 문서](https://docs.openclaw.ai)
- 💬 [Discord 커뮤니티](https://discord.com/invite/clawd)
- 🐛 [이슈 리포트](https://github.com/openclaw/openclaw/issues)
