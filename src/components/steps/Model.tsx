import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { Card, CardTitle, CardDescription } from '../ui/Card';

interface ModelProps {
  provider: string;
  selected: string;
  onSelect: (model: string) => void;
  onNext: () => void;
  onBack: () => void;
}

interface ModelOption {
  id: string;
  name: string;
  description: string;
  descriptionKo: string;
  icon: string;
}

const modelsByProvider: Record<string, ModelOption[]> = {
  anthropic: [
    { id: 'claude-opus-4-6', name: 'Claude Opus 4.6', description: 'Most capable. Best for complex tasks.', descriptionKo: '가장 강력함. 복잡한 작업에 최적.', icon: '🧠' },
    { id: 'claude-sonnet-4-5', name: 'Claude Sonnet 4.5', description: 'Fast and efficient. Great for most tasks.', descriptionKo: '빠르고 효율적. 대부분의 작업에 적합.', icon: '⚡' },
    { id: 'claude-haiku-3-5', name: 'Claude Haiku 3.5', description: 'Fastest and most affordable.', descriptionKo: '가장 빠르고 저렴함.', icon: '🚀' },
  ],
  openai: [
    { id: 'gpt-5.1-codex', name: 'GPT-5.1 Codex', description: 'Latest coding-optimized model.', descriptionKo: '최신 코딩 최적화 모델.', icon: '💻' },
    { id: 'gpt-4o', name: 'GPT-4o', description: 'Multimodal. Fast and capable.', descriptionKo: '멀티모달. 빠르고 강력함.', icon: '🌟' },
    { id: 'o3', name: 'o3', description: 'Advanced reasoning model.', descriptionKo: '고급 추론 모델.', icon: '🔮' },
    { id: 'o1', name: 'o1', description: 'Strong reasoning capabilities.', descriptionKo: '강력한 추론 능력.', icon: '💡' },
    { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: '128k context window.', descriptionKo: '128k 컨텍스트 윈도우.', icon: '⚡' },
  ],
  google: [
    { id: 'gemini-3-pro-preview', name: 'Gemini 3 Pro', description: 'Latest and most capable.', descriptionKo: '최신이자 가장 강력함.', icon: '💎' },
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Fast and efficient.', descriptionKo: '빠르고 효율적.', icon: '⚡' },
    { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', description: 'Balanced performance.', descriptionKo: '균형 잡힌 성능.', icon: '🔷' },
  ],
  openrouter: [
    { id: 'anthropic/claude-opus-4-6', name: 'Claude Opus 4.6', description: 'Via OpenRouter', descriptionKo: 'OpenRouter 경유', icon: '🧠' },
    { id: 'anthropic/claude-sonnet-4-5', name: 'Claude Sonnet 4.5', description: 'Via OpenRouter', descriptionKo: 'OpenRouter 경유', icon: '⚡' },
    { id: 'openai/gpt-4o', name: 'GPT-4o', description: 'Via OpenRouter', descriptionKo: 'OpenRouter 경유', icon: '🌟' },
    { id: 'google/gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Via OpenRouter', descriptionKo: 'OpenRouter 경유', icon: '✨' },
    { id: 'meta-llama/llama-3.3-70b', name: 'Llama 3.3 70B', description: 'Meta\'s latest open model', descriptionKo: '메타의 최신 오픈 모델', icon: '🦙' },
    { id: 'mistralai/mistral-large', name: 'Mistral Large', description: 'Mistral\'s flagship', descriptionKo: '미스트랄의 플래그십', icon: '🌀' },
    { id: 'deepseek/deepseek-r1', name: 'DeepSeek R1', description: 'Advanced reasoning', descriptionKo: '고급 추론', icon: '🔍' },
  ],
  xai: [
    { id: 'grok-3', name: 'Grok 3', description: 'Latest and most capable.', descriptionKo: '최신이자 가장 강력함.', icon: '🧠' },
    { id: 'grok-2', name: 'Grok 2', description: 'Fast and efficient.', descriptionKo: '빠르고 효율적.', icon: '⚡' },
  ],
  groq: [
    { id: 'llama-3.3-70b', name: 'Llama 3.3 70B', description: 'Ultra-fast Llama inference.', descriptionKo: '초고속 Llama 추론.', icon: '🦙' },
    { id: 'mixtral-8x7b', name: 'Mixtral 8x7B', description: 'Fast MoE model.', descriptionKo: '빠른 MoE 모델.', icon: '🌀' },
    { id: 'llama-3.1-8b', name: 'Llama 3.1 8B', description: 'Lightweight and fast.', descriptionKo: '가볍고 빠름.', icon: '🚀' },
  ],
  mistral: [
    { id: 'mistral-large', name: 'Mistral Large', description: 'Most capable Mistral model.', descriptionKo: '가장 강력한 Mistral 모델.', icon: '🧠' },
    { id: 'codestral', name: 'Codestral', description: 'Optimized for coding.', descriptionKo: '코딩에 최적화.', icon: '💻' },
    { id: 'mistral-medium', name: 'Mistral Medium', description: 'Balanced performance.', descriptionKo: '균형 잡힌 성능.', icon: '⚡' },
  ],
  venice: [
    { id: 'llama-3.3-70b', name: 'Llama 3.3 70B', description: 'Privacy-first inference.', descriptionKo: '프라이버시 중심 추론.', icon: '🦙' },
    { id: 'claude-opus-45', name: 'Claude Opus 4.5', description: 'Via Venice.', descriptionKo: 'Venice 경유.', icon: '🧠' },
  ],
  cerebras: [
    { id: 'llama-3.3-70b', name: 'Llama 3.3 70B', description: 'Fastest inference hardware.', descriptionKo: '가장 빠른 추론 하드웨어.', icon: '🦙' },
    { id: 'zai-glm-4.7', name: 'GLM 4.7', description: 'GLM on Cerebras.', descriptionKo: 'Cerebras의 GLM.', icon: '🇨🇳' },
  ],
  moonshot: [
    { id: 'kimi-k2.5', name: 'Kimi K2.5', description: 'Long context specialist.', descriptionKo: '긴 컨텍스트 전문가.', icon: '🌙' },
    { id: 'kimi-k2-thinking', name: 'Kimi K2 Thinking', description: 'Advanced reasoning.', descriptionKo: '고급 추론.', icon: '💭' },
    { id: 'kimi-k2-turbo', name: 'Kimi K2 Turbo', description: 'Fast variant.', descriptionKo: '빠른 버전.', icon: '⚡' },
  ],
  zai: [
    { id: 'glm-4.7', name: 'GLM 4.7', description: 'Latest GLM model.', descriptionKo: '최신 GLM 모델.', icon: '🧠' },
    { id: 'glm-4.6', name: 'GLM 4.6', description: 'Stable GLM model.', descriptionKo: '안정적인 GLM 모델.', icon: '⚡' },
  ],
  minimax: [
    { id: 'minimax-m2.1', name: 'MiniMax M2.1', description: 'Efficient multimodal.', descriptionKo: '효율적인 멀티모달.', icon: '📦' },
  ],
  qwen: [
    { id: 'coder-model', name: 'Qwen Coder', description: 'Optimized for coding.', descriptionKo: '코딩에 최적화.', icon: '💻' },
    { id: 'vision-model', name: 'Qwen Vision', description: 'Multimodal capabilities.', descriptionKo: '멀티모달 기능.', icon: '👁️' },
  ],
  ollama: [
    { id: 'llama3.3', name: 'Llama 3.3', description: 'Latest Llama. Requires ~40GB.', descriptionKo: '최신 Llama. ~40GB 필요.', icon: '🦙' },
    { id: 'llama3.2', name: 'Llama 3.2', description: 'Multimodal Llama.', descriptionKo: '멀티모달 Llama.', icon: '🦙' },
    { id: 'qwen2.5-coder', name: 'Qwen 2.5 Coder', description: 'Great for coding.', descriptionKo: '코딩에 적합.', icon: '💻' },
    { id: 'deepseek-r1', name: 'DeepSeek R1', description: 'Advanced reasoning.', descriptionKo: '고급 추론.', icon: '🔍' },
    { id: 'mistral', name: 'Mistral 7B', description: 'Fast and efficient.', descriptionKo: '빠르고 효율적.', icon: '🌀' },
    { id: 'codellama', name: 'Code Llama', description: 'Specialized for coding.', descriptionKo: '코딩 특화.', icon: '💻' },
  ],
  lmstudio: [
    { id: 'auto', name: 'Auto-detect', description: 'Use currently loaded model.', descriptionKo: '현재 로드된 모델 사용.', icon: '🔄' },
  ],
  'github-copilot': [
    { id: 'copilot', name: 'GitHub Copilot', description: 'Use your Copilot subscription.', descriptionKo: 'Copilot 구독 사용.', icon: '🐙' },
  ],
  'vercel-ai-gateway': [
    { id: 'anthropic/claude-opus-4.6', name: 'Claude Opus 4.6', description: 'Via Vercel Gateway.', descriptionKo: 'Vercel Gateway 경유.', icon: '🧠' },
    { id: 'openai/gpt-4o', name: 'GPT-4o', description: 'Via Vercel Gateway.', descriptionKo: 'Vercel Gateway 경유.', icon: '🌟' },
  ],
  opencode: [
    { id: 'claude-opus-4-6', name: 'Claude Opus 4.6', description: 'Via OpenCode Zen.', descriptionKo: 'OpenCode Zen 경유.', icon: '🧠' },
  ],
  synthetic: [
    { id: 'hf:MiniMaxAI/MiniMax-M2.1', name: 'MiniMax M2.1', description: 'Via Synthetic.', descriptionKo: 'Synthetic 경유.', icon: '📦' },
  ],
};

export const Model: React.FC<ModelProps> = ({
  provider,
  selected,
  onSelect,
  onNext,
  onBack,
}) => {
  const { t, i18n } = useTranslation();
  const models = modelsByProvider[provider] || modelsByProvider.anthropic;
  const isKo = i18n.language === 'ko';

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-white text-center mb-2">
        {t('model.title')}
      </h2>
      <p className="text-gray-400 text-center mb-8">
        {t('model.description')}
      </p>

      <div className="space-y-2 mb-8 max-h-80 overflow-y-auto pr-2">
        {models.map((model) => (
          <Card
            key={model.id}
            selected={selected === model.id}
            onClick={() => onSelect(model.id)}
            className="flex items-center py-3"
          >
            <span className="text-2xl mr-3">{model.icon}</span>
            <div className="flex-1 min-w-0">
              <CardTitle className="text-sm">{model.name}</CardTitle>
              <CardDescription className="text-xs">
                {isKo ? model.descriptionKo : model.description}
              </CardDescription>
            </div>
            {selected === model.id && (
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
