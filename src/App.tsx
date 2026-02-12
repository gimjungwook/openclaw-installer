import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './i18n';
import { StepIndicator } from './components/ui/StepIndicator';
import { Welcome } from './components/steps/Welcome';
import { Provider } from './components/steps/Provider';
import { ApiKey } from './components/steps/ApiKey';
import { Channel } from './components/steps/Channel';
import { ChannelConfig } from './components/steps/ChannelConfig';
import { Model } from './components/steps/Model';
import { Advanced } from './components/steps/Advanced';
import { Complete } from './components/steps/Complete';

const steps = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'provider', label: 'Provider' },
  { id: 'apiKey', label: 'API Key' },
  { id: 'channel', label: 'Channel' },
  { id: 'channelConfig', label: 'Channel Config' },
  { id: 'model', label: 'Model' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'complete', label: 'Complete' },
];

interface Config {
  provider: string;
  apiKey: string;
  channel: string;
  channelConfig: {
    botToken?: string;
    allowFrom?: string;
  };
  model: string;
  advanced: {
    workspace?: string;
    port?: string;
    notionApiKey?: string;
  };
}

function App() {
  const { t, i18n } = useTranslation();
  const [currentStep, setCurrentStep] = useState(0);
  const [config, setConfig] = useState<Config>({
    provider: 'anthropic',
    apiKey: '',
    channel: '',
    channelConfig: {},
    model: 'sonnet',
    advanced: {},
  });

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ko' ? 'en' : 'ko');
  };

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const handleStartGateway = async () => {
    // In real implementation, this would call the electron main process
    // to write the config file and start the gateway
    console.log('Starting gateway with config:', config);
    await new Promise((resolve) => setTimeout(resolve, 2000));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <Welcome onNext={nextStep} />;
      case 1:
        return (
          <Provider
            selected={config.provider}
            onSelect={(provider) => setConfig({ ...config, provider })}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 2:
        return (
          <ApiKey
            provider={config.provider}
            apiKey={config.apiKey}
            onApiKeyChange={(apiKey) => setConfig({ ...config, apiKey })}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 3:
        return (
          <Channel
            selected={config.channel}
            onSelect={(channel) => setConfig({ ...config, channel })}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 4:
        return (
          <ChannelConfig
            channel={config.channel}
            config={config.channelConfig}
            onConfigChange={(channelConfig) => setConfig({ ...config, channelConfig })}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 5:
        return (
          <Model
            provider={config.provider}
            selected={config.model}
            onSelect={(model) => setConfig({ ...config, model })}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 6:
        return (
          <Advanced
            config={config.advanced}
            onConfigChange={(advanced) => setConfig({ ...config, advanced })}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 7:
        return <Complete channel={config.channel} onStartGateway={handleStartGateway} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-[#0f0f0f]/80 backdrop-blur-lg border-b border-gray-800 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">🦞</span>
            <span className="font-semibold">{t('app.title')}</span>
          </div>
          <button
            onClick={toggleLanguage}
            className="px-3 py-1 text-sm bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
          >
            {i18n.language === 'ko' ? 'EN' : '한국어'}
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-20 pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          {currentStep > 0 && currentStep < steps.length - 1 && (
            <StepIndicator steps={steps.slice(1, -1)} currentStep={currentStep - 1} />
          )}
          <div className="mt-8">{renderStep()}</div>
        </div>
      </main>
    </div>
  );
}

export default App;
