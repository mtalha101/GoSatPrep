import { useEffect, useState } from 'react';
import Loading from './ui/Loading';

interface SequentialLoadingMessagesProps {
  isLoading: boolean;
  messages?: string[];
}

const defaultMessages = [
  "Analyzing your attempt...",
  "Identifying your strengths...",
  "Detecting areas for improvement...",
  "Crafting a study plan...",
  "Preparing your roadmap...",
  "Almost there...",
];

export default function SequentialLoadingMessages({ isLoading, messages = defaultMessages }: SequentialLoadingMessagesProps) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    if (!isLoading) {
      setCurrentMessageIndex(0);
      return;
    }

    // Reset to first message when loading starts
    setCurrentMessageIndex(0);

    const interval = setInterval(() => {
      setCurrentMessageIndex((prevIndex) => {
        // Cycle through messages, but don't go beyond the last one
        if (prevIndex < messages.length - 1) {
          return prevIndex + 1;
        }
        return prevIndex;
      });
    }, 3000); // Change message every 3 seconds

    return () => clearInterval(interval);
  }, [isLoading, messages]);

  if (!isLoading) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-12">
      <Loading />
      <p className="text-lg font-medium text-gray-700 dark:text-gray-300 animate-pulse">
        {messages[currentMessageIndex]}
      </p>
    </div>
  );
}

