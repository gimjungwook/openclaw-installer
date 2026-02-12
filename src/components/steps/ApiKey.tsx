import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface ApiKeyProps {
  provider: string;
  apiKey: string;
  onApiKeyChange: (key: string) => void;
  onNext: () => void;
  onBack: () => void;
}

interface ProviderInfo {
  name: string;
  guideUrl: string;
  placeholder: string;
  envVar: string;
  noKeyRequired?: boolean;
  specialInstructions?: { en: string; ko: string };
}

const providerInfo: Record<string, ProviderInfo> = {
  anthropic: {
    name: 'Anthropic',
    guideUrl: 'https://console.anthropic.com/settings/keys',
    placeholder: 'sk-ant-api03-...',
    envVar: 'ANTHROPIC_API_KEY',
  },
  openai: {
    name: 'OpenAI',
    guideUrl: 'https://platform.openai.com/api-keys',
    placeholder: 'sk-proj-...',
    envVar: 'OPENAI_API_KEY',
  },
  google: {
    name: 'Google AI (Gemini)',
    guideUrl: 'https://aistudio.google.com/app/apikey',
    placeholder: 'AIza...',
    envVar: 'GEMINI_API_KEY',
  },
  openrouter: {
    name: 'OpenRouter',
    guideUrl: 'https://openrouter.ai/keys',
    placeholder: 'sk-or-v1-...',
    envVar: 'OPENROUTER_API_KEY',
  },
  xai: {
    name: 'xAI',
    guideUrl: 'https://console.x.ai',
    placeholder: 'xai-...',
    envVar: 'XAI_API_KEY',
  },
  groq: {
    name: 'Groq',
    guideUrl: 'https://console.groq.com/keys',
    placeholder: 'gsk_...',
    envVar: 'GROQ_API_KEY',
  },
  mistral: {
    name: 'Mistral AI',
    guideUrl: 'https://console.mistral.ai/api-keys',
    placeholder: '...',
    envVar: 'MISTRAL_API_KEY',
  },
  venice: {
    name: 'Venice AI',
    guideUrl: 'https://venice.ai/settings/api',
    placeholder: '...',
    envVar: 'VENICE_API_KEY',
  },
  cerebras: {
    name: 'Cerebras',
    guideUrl: 'https://cloud.cerebras.ai',
    placeholder: '...',
    envVar: 'CEREBRAS_API_KEY',
  },
  moonshot: {
    name: 'Moonshot AI',
    guideUrl: 'https://platform.moonshot.ai',
    placeholder: 'sk-...',
    envVar: 'MOONSHOT_API_KEY',
  },
  zai: {
    name: 'Z.AI',
    guideUrl: 'https://open.bigmodel.cn',
    placeholder: '...',
    envVar: 'ZAI_API_KEY',
  },
  minimax: {
    name: 'MiniMax',
    guideUrl: 'https://api.minimax.chat',
    placeholder: '...',
    envVar: 'MINIMAX_API_KEY',
  },
  qwen: {
    name: 'Qwen',
    guideUrl: 'https://qwen.ai',
    placeholder: '',
    envVar: '',
    noKeyRequired: true,
    specialInstructions: {
      en: 'Qwen uses OAuth login. Run: openclaw plugins enable qwen-portal-auth && openclaw models auth login --provider qwen-portal',
      ko: 'Qwen은 OAuth 로그인을 사용합니다. 실행: openclaw plugins enable qwen-portal-auth && openclaw models auth login --provider qwen-portal',
    },
  },
  ollama: {
    name: 'Ollama',
    guideUrl: 'https://ollama.ai/download',
    placeholder: '',
    envVar: '',
    noKeyRequired: true,
    specialInstructions: {
      en: 'Ollama runs locally. No API key needed. Install Ollama and pull a model (e.g., ollama pull llama3.3)',
      ko: 'Ollama는 로컬에서 실행됩니다. API 키 불필요. Ollama를 설치하고 모델을 다운로드하세요 (예: ollama pull llama3.3)',
    },
  },
  lmstudio: {
    name: 'LM Studio',
    guideUrl: 'https://lmstudio.ai',
    placeholder: '',
    envVar: '',
    noKeyRequired: true,
    specialInstructions: {
      en: 'LM Studio runs locally. Start the server in LM Studio and ensure it\'s running on localhost:1234',
      ko: 'LM Studio는 로컬에서 실행됩니다. LM Studio에서 서버를 시작하고 localhost:1234에서 실행 중인지 확인하세요',
    },
  },
  'github-copilot': {
    name: 'GitHub Copilot',
    guideUrl: 'https://github.com/settings/copilot',
    placeholder: '',
    envVar: 'COPILOT_GITHUB_TOKEN',
    specialInstructions: {
      en: 'Use your GitHub token with Copilot access. Can also use GH_TOKEN or GITHUB_TOKEN.',
      ko: 'Copilot 접근 권한이 있는 GitHub 토큰을 사용하세요. GH_TOKEN 또는 GITHUB_TOKEN도 사용 가능.',
    },
  },
  'vercel-ai-gateway': {
    name: 'Vercel AI Gateway',
    guideUrl: 'https://vercel.com/docs/ai',
    placeholder: '...',
    envVar: 'AI_GATEWAY_API_KEY',
  },
  opencode: {
    name: 'OpenCode Zen',
    guideUrl: 'https://opencode.ai',
    placeholder: '...',
    envVar: 'OPENCODE_API_KEY',
  },
  synthetic: {
    name: 'Synthetic',
    guideUrl: 'https://synthetic.new',
    placeholder: '...',
    envVar: 'SYNTHETIC_API_KEY',
  },
};

export const ApiKey: React.FC<ApiKeyProps> = ({
  provider,
  apiKey,
  onApiKeyChange,
  onNext,
  onBack,
}) => {
  const { t, i18n } = useTranslation();
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<'success' | 'error' | null>(null);
  const isKo = i18n.language === 'ko';

  const info = providerInfo[provider] || providerInfo.anthropic;

  // No key required - show special instructions
  if (info.noKeyRequired) {
    return (
      <div className="max-w-xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-2">
          {info.name} {isKo ? '설정' : 'Setup'}
        </h2>
        
        <div className="bg-gray-800/50 rounded-xl p-6 mb-8">
          <div className="flex items-start mb-4">
            <span className="text-2xl mr-3">ℹ️</span>
            <p className="text-gray-300">
              {info.specialInstructions
                ? (isKo ? info.specialInstructions.ko : info.specialInstructions.en)
                : (isKo ? 'API 키가 필요하지 않습니다.' : 'No API key required.')}
            </p>
          </div>
          
          <a
            href={info.guideUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 text-sm"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            {isKo ? '자세히 보기' : 'Learn more'}
          </a>
        </div>

        <div className="flex justify-between">
          <Button variant="ghost" onClick={onBack}>
            ← {t('common.back')}
          </Button>
          <Button onClick={onNext}>
            {t('common.next')} →
          </Button>
        </div>
      </div>
    );
  }

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setTestResult(apiKey.length > 10 ? 'success' : 'error');
    setTesting(false);
  };

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-white text-center mb-2">
        {t('apiKey.title')}
      </h2>
      <p className="text-gray-400 text-center mb-8">
        {t('apiKey.description', { provider: info.name })}
      </p>

      <div className="space-y-6 mb-8">
        <Input
          label={`${info.name} API Key`}
          type="password"
          placeholder={info.placeholder}
          value={apiKey}
          onChange={(e) => {
            onApiKeyChange(e.target.value);
            setTestResult(null);
          }}
          helperText={info.envVar ? `Environment variable: ${info.envVar}` : undefined}
        />

        {info.specialInstructions && (
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
            <p className="text-yellow-400 text-sm">
              {isKo ? info.specialInstructions.ko : info.specialInstructions.en}
            </p>
          </div>
        )}

        <a
          href={info.guideUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-blue-400 hover:text-blue-300 text-sm"
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          {t('apiKey.guide')}
        </a>

        <Button
          variant="secondary"
          onClick={handleTest}
          disabled={!apiKey || testing}
          className="w-full"
        >
          {testing ? t('apiKey.testing') : t('apiKey.test')}
        </Button>

        {testResult && (
          <div className={`p-4 rounded-lg ${testResult === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
            {testResult === 'success' ? t('apiKey.success') : t('apiKey.error')}
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack}>
          ← {t('common.back')}
        </Button>
        <Button onClick={onNext} disabled={!apiKey}>
          {t('common.next')} →
        </Button>
      </div>
    </div>
  );
};
