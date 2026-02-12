#!/bin/bash

set -e

echo "🦞 OpenClaw 설치를 시작합니다..."
echo ""

# 색상
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Node.js 체크 및 설치
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓${NC} Node.js가 이미 설치되어 있습니다: $NODE_VERSION"
else
    echo -e "${YELLOW}→${NC} Node.js를 설치합니다..."
    
    # macOS
    if [[ "$OSTYPE" == "darwin"* ]]; then
        if command -v brew &> /dev/null; then
            brew install node
        else
            echo "Homebrew를 먼저 설치합니다..."
            /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
            brew install node
        fi
    # Linux
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        if command -v apt &> /dev/null; then
            curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
            sudo apt-get install -y nodejs
        elif command -v dnf &> /dev/null; then
            sudo dnf install -y nodejs
        elif command -v pacman &> /dev/null; then
            sudo pacman -S nodejs npm
        else
            echo -e "${RED}✗${NC} 패키지 매니저를 찾을 수 없습니다. Node.js를 수동으로 설치해주세요:"
            echo "  https://nodejs.org"
            exit 1
        fi
    fi
    
    echo -e "${GREEN}✓${NC} Node.js 설치 완료: $(node -v)"
fi

echo ""

# OpenClaw 설치
echo -e "${YELLOW}→${NC} OpenClaw를 설치합니다..."
npm install -g openclaw

echo ""
echo -e "${GREEN}════════════════════════════════════════${NC}"
echo -e "${GREEN}✓ OpenClaw 설치 완료!${NC}"
echo -e "${GREEN}════════════════════════════════════════${NC}"
echo ""
echo "다음 명령어로 설정을 시작하세요:"
echo ""
echo -e "  ${YELLOW}openclaw init${NC}"
echo ""
