import React, { useState, useEffect } from 'react';
import { useProfileStore } from '@/store/useProfileStore';

export const GreetingSection: React.FC = () => {
  const { profile } = useProfileStore();
  const [greeting, setGreeting] = useState('Good Morning');

  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      if (hour >= 5 && hour < 12) {
        setGreeting('Good Morning');
      } else if (hour >= 12 && hour < 17) {
        setGreeting('Good Afternoon');
      } else if (hour >= 17 && hour < 22) {
        setGreeting('Good Evening');
      } else {
        setGreeting('Good Night');
      }
    };

    updateGreeting();
    const interval = setInterval(updateGreeting, 60000);
    return () => clearInterval(interval);
  }, []);

  const firstName = profile.displayName.split(' ')[0] || 'Zunaid';

  return (
    <div className="flex flex-col select-none min-w-0">
      <h1 className="font-heading font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-text-primary tracking-tight truncate">
        {greeting},{' '}
        <span className="text-primary hover:text-primary-light transition-colors">
          {firstName}!
        </span>
      </h1>
      <div className="flex items-center gap-2 mt-0.5 sm:mt-1">
        <span className="w-1 h-3 sm:h-3.5 bg-primary rounded-full inline-block shrink-0" />
        <p className="text-[11px] sm:text-xs lg:text-sm text-text-secondary font-medium truncate">
          Build smarter. Deliver better.
        </p>
      </div>
    </div>
  );
};
