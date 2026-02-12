import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/Button';

interface WelcomeProps {
  onNext: () => void;
}

export const Welcome: React.FC<WelcomeProps> = ({ onNext }) => {
  const { t } = useTranslation();

  const features = [
    t('welcome.features.item1'),
    t('welcome.features.item2'),
    t('welcome.features.item3'),
    t('welcome.features.item4'),
  ];

  return (
    <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
      <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
        <span className="text-4xl">🦞</span>
      </div>
      
      <h1 className="text-3xl font-bold text-white mb-4">
        {t('welcome.title')}
      </h1>
      
      <p className="text-gray-400 text-lg mb-8">
        {t('welcome.description')}
      </p>

      <div className="bg-gray-800/50 rounded-xl p-6 mb-8 w-full text-left">
        <h3 className="text-white font-semibold mb-4">{t('welcome.features.title')}</h3>
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start text-gray-300">
              <svg
                className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <Button size="lg" onClick={onNext}>
        {t('welcome.start')} →
      </Button>
    </div>
  );
};
