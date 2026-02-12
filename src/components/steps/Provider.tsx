import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { Card, CardTitle, CardDescription } from '../ui/Card';

interface ProviderProps {
  selected: string;
  onSelect: (provider: string) => void;
  onNext: () => void;
  onBack: () => void;
}

interface ProviderOption {
  id: string;
  icon: string;
  recommended?: boolean;
  name: string;
  nameKo: string;
  description: string;
  descriptionKo: string;
  category: 'popular' | 'cloud' | 'local' | 'other';
}

const providers: ProviderOption[] = [
  // Popular
  {
    id: 'anthropic',
    icon: '🟠',
    recommended: true,
    name: 'Anthropic (Claude)',
    nameKo: 'Anthropic (Claude)',
    description: 'Claude Opus 4.6, Sonnet 4.5, Haiku. Best for coding and analysis.',
    descriptionKo: 'Claude Opus 4.6, Sonnet 4.5, Haiku. 코딩과 분석에 최적.',
    category: 'popular',
  },
  {
    id: 'openai',
    icon: '🟢',
    name: 'OpenAI (GPT)',
    nameKo: 'OpenAI (GPT)',
    description: 'GPT-5.1, GPT-4o, o1, o3. Industry standard models.',
    descriptionKo: 'GPT-5.1, GPT-4o, o1, o3. 업계 표준 모델.',
    category: 'popular',
  },
  {
    id: 'openrouter',
    icon: '🌐',
    name: 'OpenRouter',
    nameKo: 'OpenRouter',
    description: 'Access 100+ models via single API. Claude, GPT, Gemini, Llama, etc.',
    descriptionKo: '단일 API로 100+ 모델 접근. Claude, GPT, Gemini, Llama 등.',
    category: 'popular',
  },
  {
    id: 'google',
    icon: '🔵',
    name: 'Google (Gemini)',
    nameKo: 'Google (Gemini)',
    description: 'Gemini 3 Pro, Gemini 2.5 Flash. Google AI Studio API.',
    descriptionKo: 'Gemini 3 Pro, Gemini 2.5 Flash. Google AI Studio API.',
    category: 'popular',
  },
  // Cloud providers
  {
    id: 'xai',
    icon: '✖️',
    name: 'xAI (Grok)',
    nameKo: 'xAI (Grok)',
    description: 'Grok-3, Grok-2. Elon Musk\'s AI company.',
    descriptionKo: 'Grok-3, Grok-2. 일론 머스크의 AI 회사.',
    category: 'cloud',
  },
  {
    id: 'groq',
    icon: '⚡',
    name: 'Groq',
    nameKo: 'Groq',
    description: 'Ultra-fast inference. Llama, Mixtral at lightning speed.',
    descriptionKo: '초고속 추론. Llama, Mixtral을 번개 속도로.',
    category: 'cloud',
  },
  {
    id: 'mistral',
    icon: '🌀',
    name: 'Mistral AI',
    nameKo: 'Mistral AI',
    description: 'Mistral Large, Codestral. European AI leader.',
    descriptionKo: 'Mistral Large, Codestral. 유럽 AI 선두주자.',
    category: 'cloud',
  },
  {
    id: 'venice',
    icon: '🎭',
    name: 'Venice AI',
    nameKo: 'Venice AI',
    description: 'Privacy-first inference. Llama 3.3 70B, Claude Opus.',
    descriptionKo: '프라이버시 중심 추론. Llama 3.3 70B, Claude Opus.',
    category: 'cloud',
  },
  {
    id: 'cerebras',
    icon: '🧊',
    name: 'Cerebras',
    nameKo: 'Cerebras',
    description: 'Fastest AI inference hardware. Llama models.',
    descriptionKo: '가장 빠른 AI 추론 하드웨어. Llama 모델.',
    category: 'cloud',
  },
  {
    id: 'moonshot',
    icon: '🌙',
    name: 'Moonshot (Kimi)',
    nameKo: 'Moonshot (Kimi)',
    description: 'Kimi K2.5, K2 Thinking. Long context specialist.',
    descriptionKo: 'Kimi K2.5, K2 Thinking. 긴 컨텍스트 전문가.',
    category: 'cloud',
  },
  {
    id: 'zai',
    icon: '🇨🇳',
    name: 'Z.AI (GLM)',
    nameKo: 'Z.AI (GLM)',
    description: 'GLM-4.7, GLM-4.6. Chinese AI models.',
    descriptionKo: 'GLM-4.7, GLM-4.6. 중국 AI 모델.',
    category: 'cloud',
  },
  {
    id: 'minimax',
    icon: '📦',
    name: 'MiniMax',
    nameKo: 'MiniMax',
    description: 'MiniMax M2.1. Efficient multimodal model.',
    descriptionKo: 'MiniMax M2.1. 효율적인 멀티모달 모델.',
    category: 'cloud',
  },
  {
    id: 'qwen',
    icon: '☁️',
    name: 'Qwen (Alibaba)',
    nameKo: 'Qwen (Alibaba)',
    description: 'Qwen Coder, Vision. Free tier available.',
    descriptionKo: 'Qwen Coder, Vision. 무료 티어 가능.',
    category: 'cloud',
  },
  // Local
  {
    id: 'ollama',
    icon: '🦙',
    name: 'Ollama (Local)',
    nameKo: 'Ollama (로컬)',
    description: 'Run models locally. Llama, Mistral, DeepSeek. Free & private.',
    descriptionKo: '로컬에서 모델 실행. Llama, Mistral, DeepSeek. 무료 & 비공개.',
    category: 'local',
  },
  {
    id: 'lmstudio',
    icon: '🖥️',
    name: 'LM Studio (Local)',
    nameKo: 'LM Studio (로컬)',
    description: 'Local LLM with GUI. OpenAI-compatible API.',
    descriptionKo: 'GUI가 있는 로컬 LLM. OpenAI 호환 API.',
    category: 'local',
  },
  // Other
  {
    id: 'github-copilot',
    icon: '🐙',
    name: 'GitHub Copilot',
    nameKo: 'GitHub Copilot',
    description: 'Use your existing Copilot subscription.',
    descriptionKo: '기존 Copilot 구독 사용.',
    category: 'other',
  },
  {
    id: 'vercel-ai-gateway',
    icon: '▲',
    name: 'Vercel AI Gateway',
    nameKo: 'Vercel AI Gateway',
    description: 'Access multiple providers via Vercel.',
    descriptionKo: 'Vercel을 통해 여러 provider 접근.',
    category: 'other',
  },
  {
    id: 'opencode',
    icon: '💻',
    name: 'OpenCode Zen',
    nameKo: 'OpenCode Zen',
    description: 'Claude Opus 4.6 via OpenCode.',
    descriptionKo: 'OpenCode를 통한 Claude Opus 4.6.',
    category: 'other',
  },
  {
    id: 'synthetic',
    icon: '🔮',
    name: 'Synthetic',
    nameKo: 'Synthetic',
    description: 'Access HuggingFace models via Anthropic API.',
    descriptionKo: 'Anthropic API를 통해 HuggingFace 모델 접근.',
    category: 'other',
  },
];

const categories = [
  { id: 'popular', label: 'Popular', labelKo: '인기' },
  { id: 'cloud', label: 'Cloud Providers', labelKo: '클라우드 제공자' },
  { id: 'local', label: 'Local / Self-hosted', labelKo: '로컬 / 셀프호스트' },
  { id: 'other', label: 'Other', labelKo: '기타' },
];

export const Provider: React.FC<ProviderProps> = ({
  selected,
  onSelect,
  onNext,
  onBack,
}) => {
  const { t, i18n } = useTranslation();
  const isKo = i18n.language === 'ko';

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-white text-center mb-2">
        {t('provider.title')}
      </h2>
      <p className="text-gray-400 text-center mb-6">
        {t('provider.description')}
      </p>

      <div className="space-y-6 mb-8 max-h-[28rem] overflow-y-auto pr-2">
        {categories.map((category) => {
          const categoryProviders = providers.filter((p) => p.category === category.id);
          if (categoryProviders.length === 0) return null;
          
          return (
            <div key={category.id}>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-2">
                {isKo ? category.labelKo : category.label}
              </h3>
              <div className="space-y-2">
                {categoryProviders.map((provider) => (
                  <Card
                    key={provider.id}
                    selected={selected === provider.id}
                    onClick={() => onSelect(provider.id)}
                    className="flex items-center py-3"
                  >
                    <span className="text-2xl mr-3">{provider.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center">
                        <CardTitle className="text-sm truncate">
                          {isKo ? provider.nameKo : provider.name}
                        </CardTitle>
                        {provider.recommended && (
                          <span className="ml-2 px-1.5 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded flex-shrink-0">
                            {isKo ? '추천' : 'Rec'}
                          </span>
                        )}
                      </div>
                      <CardDescription className="text-xs truncate">
                        {isKo ? provider.descriptionKo : provider.description}
                      </CardDescription>
                    </div>
                    {selected === provider.id && (
                      <svg
                        className="w-5 h-5 text-blue-500 flex-shrink-0 ml-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack}>
          ← {t('common.back')}
        </Button>
        <Button onClick={onNext} disabled={!selected}>
          {t('common.next')} →
        </Button>
      </div>
    </div>
  );
};
