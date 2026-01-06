'use client';

import React, { ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';

type TranslationAudioPlayerProps = {
  text: string;
  language: any;
  id: string;
  children: ReactNode;
  voice: any;
  disabled?: boolean;
};

export function TranslationAudioPlayer({
  children,
}: TranslationAudioPlayerProps) {
  const { toast } = useToast();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toast({
      title: "Audio Feature Disabled",
      description: "Voice functionality is currently unavailable because API keys are not configured. We're working on a lightweight offline solution!",
      variant: "destructive",
    });
  };

  return (
    <div onClick={handleClick} className="inline-block cursor-pointer">
      {children}
    </div>
  );
}
