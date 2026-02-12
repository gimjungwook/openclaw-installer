import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';

interface CompleteProps {
  channel: string;
  onStartGateway: () => Promise<void>;
}

export const Complete: React.FC<CompleteProps> = ({ channel, onStartGateway }) => {
  const { t } = useTranslation();
  const [starting, setStarting] = useState(false);
  const [started, setStarted] = useState(false);

  const handleStart = async () => {
    setStarting(true);
    try {
      await onStartGateway();
      setStarted(true);
    } catch (error) {
      console.error('Failed to start gateway:', error);
    }
    setStarting(false);
  };

  const channelNames: Record<string, string> = {
    telegram: 'Telegram',
    discord: 'Discord',
    signal: 'Signal',
  };

  return (
    <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
      <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
        <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      <h1 className="text-3xl font-bold text-white mb-4">
        {t('complete.title')}
      </h1>

      <p className="text-gray-400 text-lg mb-8">
        {t('complete.description')}
      </p>

      <div className="bg-gray-800/50 rounded-xl p-6 mb-8 w-full text-left">
        <h3 className="text-white font-semibold mb-4">{t('complete.nextSteps.title')}</h3>
        <ol className="space-y-3 list-decimal list-inside">
          <li className="text-gray-300">{t('complete.nextSteps.item1')}</li>
          <li className="text-gray-300">
            {t('complete.nextSteps.item2', { channel: channelNames[channel] })}
          </li>
          <li className="text-gray-300">{t('complete.nextSteps.item3')}</li>
        </ol>
      </div>

      <div className="space-y-4 w-full max-w-xs">
        {!started ? (
          <Button size="lg" className="w-full" onClick={handleStart} disabled={starting}>
            {starting ? t('common.loading') : t('complete.startGateway')}
          </Button>
        ) : (
          <div className="bg-green-500/20 text-green-400 p-4 rounded-lg">
            🟢 OpenClaw is running!
          </div>
        )}
      </div>
    </div>
  );
};
