import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface AdvancedProps {
  config: {
    workspace?: string;
    port?: string;
    notionApiKey?: string;
  };
  onConfigChange: (config: { workspace?: string; port?: string; notionApiKey?: string }) => void;
  onNext: () => void;
  onBack: () => void;
}

export const Advanced: React.FC<AdvancedProps> = ({
  config,
  onConfigChange,
  onNext,
  onBack,
}) => {
  const { t } = useTranslation();

  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-white text-center mb-2">
        {t('advanced.title')}
      </h2>
      <p className="text-gray-400 text-center mb-8">
        {t('advanced.description')}
      </p>

      <div className="space-y-6 mb-8">
        <Input
          label={t('advanced.workspace.label')}
          placeholder={t('advanced.workspace.placeholder')}
          value={config.workspace || ''}
          onChange={(e) => onConfigChange({ ...config, workspace: e.target.value })}
        />

        <Input
          label={t('advanced.port.label')}
          placeholder={t('advanced.port.placeholder')}
          type="number"
          value={config.port || ''}
          onChange={(e) => onConfigChange({ ...config, port: e.target.value })}
        />

        <div className="border-t border-gray-700 pt-6">
          <h3 className="text-white font-medium mb-4">{t('advanced.notion.label')}</h3>
          <Input
            label={t('advanced.notion.apiKey')}
            type="password"
            placeholder={t('advanced.notion.placeholder')}
            value={config.notionApiKey || ''}
            onChange={(e) => onConfigChange({ ...config, notionApiKey: e.target.value })}
          />
        </div>
      </div>

      <div className="flex justify-between">
        <Button variant="ghost" onClick={onBack}>
          ← {t('common.back')}
        </Button>
        <div className="space-x-2">
          <Button variant="secondary" onClick={onNext}>
            {t('common.skip')}
          </Button>
          <Button onClick={onNext}>
            {t('common.next')} →
          </Button>
        </div>
      </div>
    </div>
  );
};
