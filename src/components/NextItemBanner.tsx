import { ArrowRight, BookOpen, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from './ui/Button';
import { PlanItem } from '../types/database.types';
import { formatTopicName } from '../lib/utils';

interface NextItemBannerProps {
  nextItem: PlanItem | null;
  subject: 'math' | 'english';
  studyPlanId?: string;
  nextItemIndex?: number;
}

export default function NextItemBanner({ nextItem, subject, studyPlanId, nextItemIndex }: NextItemBannerProps) {
  const navigate = useNavigate();

  if (!nextItem) {
    return null;
  }

  const handleStart = () => {
    if (nextItem.type === 'lesson') {
      // Navigate to lesson page
      navigate('/lesson', {
        state: {
          section: subject,
          topic: nextItem.topic,
          subtopics: nextItem.subtopics,
          studyPlanId,
          planItemIndex: nextItemIndex,
        },
      });
    } else {
      // Navigate to practice attempt page
      navigate('/practice/attempt', {
        state: {
          subject,
          topicId: nextItem.topic,
          subtopicIds: nextItem.subtopics,
          difficulty: nextItem.difficulty,
          studyPlanId,
          planItemIndex: nextItemIndex,
        },
      });
    }
  };

  const Icon = nextItem.type === 'lesson' ? BookOpen : Target;
  const typeLabel = nextItem.type === 'lesson' ? 'Lesson' : 'Practice';
  const difficultyColors = {
    easy: 'text-green-600 dark:text-green-400',
    medium: 'text-yellow-600 dark:text-yellow-400',
    hard: 'text-red-600 dark:text-red-400',
  };

  return (
    <div className="bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-950 dark:to-primary-900 border border-primary-200 dark:border-primary-800 rounded-lg p-4 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          <div className="bg-primary-500 p-2.5 rounded-lg flex-shrink-0">
            <Icon className="text-white w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Up Next
              </h3>
              <span className="text-xs px-2 py-0.5 bg-primary-200 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full">
                {typeLabel}
              </span>
            </div>
            <p className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              {formatTopicName(nextItem.topic)}
            </p>
            <p className={`text-sm font-medium ${difficultyColors[nextItem.difficulty]}`}>
              Difficulty: {nextItem.difficulty.charAt(0).toUpperCase() + nextItem.difficulty.slice(1)}
            </p>
          </div>
        </div>
        <Button onClick={handleStart} className="w-full sm:w-auto">
          Start Now
          <ArrowRight className="ml-2" size={16} />
        </Button>
      </div>
    </div>
  );
}

