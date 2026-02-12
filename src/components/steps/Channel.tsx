import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';
import { Card, CardTitle, CardDescription } from '../ui/Card';

interface ChannelProps {
  selected: string;
  onSelect: (channel: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const channels = [
  {
    id: 'telegram',
    icon: '📱',
  },
  {
    id: 'discord',
    icon: '💬',
  },
  {
    id: 'signal',
    icon: '🔒',
  },
];

export const Channel: React.FC<ChannelProps> = ({
  selected,
  onSelect,
  onNext,
  onBack,
}) => {
  const { t } = useTranslation();

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-white text-center mb-2">
        {t('channel.title')}
      </h2>
      <p className="text-gray-400 text-center mb-8">
        {t('channel.description')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {channels.map((channel) => (
          <Card
            key={channel.id}
            selected={selected === channel.id}
            onClick={() => onSelect(channel.id)}
            className="text-center py-6"
          >
            <span className="text-4xl mb-3 block">{channel.icon}</span>
            <CardTitle className="text-center">{t(`channel.${channel.id}.name`)}</CardTitle>
            <CardDescription className="text-center">
              {t(`channel.${channel.id}.description`)}
            </CardDescription>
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
