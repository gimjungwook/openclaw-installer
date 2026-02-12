import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface ChannelConfigProps {
  channel: string;
  config: {
    botToken?: string;
    allowFrom?: string;
  };
  onConfigChange: (config: { botToken?: string; allowFrom?: string }) => void;
  onNext: () => void;
  onBack: () => void;
}

export const ChannelConfig: React.FC<ChannelConfigProps> = ({
  channel,
  config,
  onConfigChange,
  onNext,
  onBack,
}) => {
  const { t } = useTranslation();

  const guideUrls: Record<string, string> = {
    telegram: 'https://core.telegram.org/bots/tutorial',
    discord: 'https://discord.com/developers/docs/getting-started',
    signal: 'https://signal.org/',
  };

  if (channel === 'telegram') {
    return (
      <div className="max-w-xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-2">
          {t('channelConfig.telegram.title')}
        </h2>
        <p className="text-gray-400 text-center mb-8">
          {t('channelConfig.telegram.description')}
        </p>

        <div className="space-y-6 mb-8">
          <Input
            label={t('channelConfig.telegram.tokenLabel')}
            type="password"
            placeholder={t('channelConfig.telegram.tokenPlaceholder')}
            value={config.botToken || ''}
            onChange={(e) => onConfigChange({ ...config, botToken: e.target.value })}
          />

          <Input
            label={t('channelConfig.telegram.allowFromLabel')}
            placeholder={t('channelConfig.telegram.allowFromPlaceholder')}
            value={config.allowFrom || ''}
            onChange={(e) => onConfigChange({ ...config, allowFrom: e.target.value })}
            helperText={t('channelConfig.telegram.allowFromHelp')}
          />

          <a
            href={guideUrls[channel]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 text-sm"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            {t('channelConfig.telegram.guide')}
          </a>
        </div>

        <div className="flex justify-between">
          <Button variant="ghost" onClick={onBack}>
            ← {t('common.back')}
          </Button>
          <Button onClick={onNext} disabled={!config.botToken}>
            {t('common.next')} →
          </Button>
        </div>
      </div>
    );
  }

  // Default fallback for other channels
  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-white text-center mb-2">
        {channel} Setup
      </h2>
      <p className="text-gray-400 text-center mb-8">
        Configuration for {channel} coming soon.
      </p>
      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack}>
          ← {t('common.back')}
        </Button>
        <Button onClick={onNext}>
          {t('common.skip')} →
        </Button>
      </div>
    </div>
  );
};
