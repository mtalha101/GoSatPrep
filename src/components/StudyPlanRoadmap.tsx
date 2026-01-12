import { doc, getDoc } from 'firebase/firestore';
import { BookOpen, Check, Circle, Crown, Lock, RotateCw, Sparkles, Target, Trophy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSubscription } from '../contexts/SubscriptionContext';
import { db } from '../lib/firebase';
import { cn, formatTopicName } from '../lib/utils';
import { PlanItem } from '../types/database.types';
import Button from './ui/Button';

interface StudyPlanRoadmapProps {
  planItems: PlanItem[];
  subject: 'math' | 'english';
  studyPlanId?: string;
  userId?: string;
}

export default function StudyPlanRoadmap({ planItems, subject, studyPlanId, userId }: StudyPlanRoadmapProps) {
  const navigate = useNavigate();
  const { isSubscribed } = useSubscription();
  const [practiceScores, setPracticeScores] = useState<{ [key: string]: number }>({});

  // Fetch practice scores for completed practice items
  useEffect(() => {
    const fetchPracticeScores = async () => {
      if (!userId) return;

      const scores: { [key: string]: number } = {};

      for (const item of planItems) {
        if (item.type === 'practice' && item.completed && item.attemptId) {
          try {
            const attemptRef = doc(db, 'users', userId, 'practice_attempts', item.attemptId);
            const attemptDoc = await getDoc(attemptRef);

            if (attemptDoc.exists()) {
              const data = attemptDoc.data();
              scores[item.attemptId] = data.accuracyPercentage || 0;
            }
          } catch (error) {
            console.error('Error fetching practice score:', error);
          }
        }
      }

      setPracticeScores(scores);
    };

    fetchPracticeScores();
  }, [planItems, userId]);

  if (planItems.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">
          No study plan items available yet.
        </p>
      </div>
    );
  }

  // Determine if an item is locked for free users
  // Note: All lessons and practice tests are now unlocked for free users
  // Only mock tests remain locked (handled separately)
  const isItemLocked = (index: number): boolean => {
    // All lessons and practice tests are unlocked
    return false;
  };

  const handleItemClick = (item: PlanItem, index: number) => {
    // Check if item is locked for free users
    if (isItemLocked(index)) {
      navigate('/subscribe');
      return;
    }

    // Block completed practice tests (they use the reattempt button)
    if (item.completed && item.type === 'practice') return;

    // Navigate based on item type
    if (item.type === 'practice') {
      navigate('/practice/attempt', {
        state: {
          subject,
          topicId: item.topic,
          subtopicIds: item.subtopics,
          difficulty: item.difficulty,
          studyPlanId,
          planItemIndex: index,
        },
      });
    } else if (item.type === 'lesson') {
      // Navigate to lesson page (works for both pending and completed lessons)
      navigate('/lesson', {
        state: {
          section: subject,
          topic: item.topic,
          subtopics: item.subtopics,
          studyPlanId,
          planItemIndex: index,
        },
      });
    }
  };

  const handleReattempt = (item: PlanItem, index: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering parent onClick

    if (item.type === 'practice') {
      navigate('/practice/attempt', {
        state: {
          subject,
          topicId: item.topic,
          subtopicIds: item.subtopics,
          difficulty: item.difficulty,
          studyPlanId,
          planItemIndex: index,
        },
      });
    }
  };

  // Find the index of the first pending item (next item to do)
  const firstPendingIndex = planItems.findIndex(item => !item.completed);

  // Check if all items are completed
  const allItemsCompleted = planItems.every(item => item.completed);

  // Mock test is unlocked only if: subscribed AND all items completed
  const isMockTestUnlocked = isSubscribed && allItemsCompleted;

  // Check if user has any locked items
  // Since lessons and practices are now unlocked, we only check for locked mock tests
  const hasLockedItems = !isMockTestUnlocked;

  return (
    <div className="space-y-0">
      {planItems.map((item, index) => {
        const isLast = index === planItems.length - 1;
        const Icon = item.type === 'lesson' ? BookOpen : Target;
        const isCompleted = item.completed;
        const isLocked = isItemLocked(index);
        const isNextItem = index === firstPendingIndex && !isLocked; // This is the next pending item
        const practiceScore = item.attemptId ? practiceScores[item.attemptId] : null;
        const isPerfectScore = practiceScore === 100;

        const difficultyColors = {
          easy: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400',
          medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400',
          hard: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400',
        };

        return (
          <div key={index} className="relative flex gap-4">
            {/* Timeline line */}
            {!isLast && (
              <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700" />
            )}

            {/* Status indicator */}
            <div className="relative flex-shrink-0 mt-1">
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors',
                  isLocked
                    ? 'bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700' // Grey for locked items
                    : isCompleted
                      ? 'bg-secondary-500 border-secondary-500' // Green filled for completed
                      : isNextItem
                        ? 'bg-white dark:bg-gray-900 border-primary-500' // Blue border for next item
                        : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700' // Grey for future items
                )}
              >
                {isLocked ? (
                  <Lock className="text-gray-400" size={16} />
                ) : isCompleted ? (
                  <Check className="text-white" size={20} />
                ) : isNextItem ? (
                  <Circle className="text-primary-500" size={12} fill="currentColor" />
                ) : (
                  <Circle className="text-gray-400" size={12} fill="currentColor" />
                )}
              </div>
            </div>

            {/* Item content */}
            <div
              className={cn(
                'flex-1 pb-8 group',
                (isLocked || isNextItem || (isCompleted && item.type === 'lesson')) && 'cursor-pointer'
              )}
              onClick={() => {
                // Handle locked item click
                if (isLocked) {
                  handleItemClick(item, index);
                  return;
                }
                // Allow clicking on next item or completed lessons
                if (isNextItem || (isCompleted && item.type === 'lesson')) {
                  handleItemClick(item, index);
                }
              }}
            >
              <div
                className={cn(
                  'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-4 transition-all relative',
                  isLocked && 'opacity-75 hover:border-accent-300 dark:hover:border-accent-700 hover:shadow-md',
                  !isLocked && isNextItem && 'hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-md',
                  !isLocked && isCompleted && item.type === 'lesson' && 'hover:border-secondary-300 dark:hover:border-secondary-700 hover:shadow-sm'
                )}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2 flex-1">
                    <div
                      className={cn(
                        'p-1.5 rounded',
                        isLocked
                          ? 'bg-gray-100 dark:bg-gray-800'
                          : isCompleted
                            ? 'bg-secondary-100 dark:bg-secondary-950'
                            : isNextItem
                              ? 'bg-primary-100 dark:bg-primary-950'
                              : 'bg-gray-100 dark:bg-gray-800'
                      )}
                    >
                      <Icon
                        className={cn(
                          'w-4 h-4',
                          isLocked
                            ? 'text-gray-600 dark:text-gray-400'
                            : isCompleted
                              ? 'text-secondary-600 dark:text-secondary-400'
                              : isNextItem
                                ? 'text-primary-600 dark:text-primary-400'
                                : 'text-gray-600 dark:text-gray-400'
                        )}
                      />
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                      {formatTopicName(item.topic)}
                    </h3>
                    {isLocked && (
                      <div className="flex items-center gap-1 bg-gradient-to-r from-accent-500 to-yellow-500 text-white px-2 py-0.5 rounded-full">
                        <Crown size={12} />
                        <span className="text-xs font-semibold">Premium</span>
                      </div>
                    )}
                  </div>

                  <span
                    className={cn(
                      'text-xs px-2 py-1 rounded-full font-medium whitespace-nowrap',
                      difficultyColors[item.difficulty]
                    )}
                  >
                    {item.difficulty}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={cn(
                          'text-xs px-2 py-0.5 rounded-full',
                          item.type === 'lesson'
                            ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400'
                            : 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400'
                        )}
                      >
                        {item.type === 'lesson' ? 'Lesson' : 'Practice'}
                      </span>

                      {/* Show score for completed practice items */}
                      {isCompleted && item.type === 'practice' && practiceScore !== null && (
                        <span className={cn(
                          'text-xs px-2 py-0.5 rounded-full font-semibold',
                          practiceScore === 100
                            ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                            : practiceScore >= 70
                              ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                              : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                        )}>
                          Score: {practiceScore}%
                        </span>
                      )}

                      {isCompleted && item.completedAt && (
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          Completed {new Date(item.completedAt).toLocaleDateString()}
                        </span>
                      )}

                      {/* Clickable indicator for completed lessons */}
                      {isCompleted && item.type === 'lesson' && (
                        <span className="text-xs text-secondary-600 dark:text-secondary-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          Click to revisit →
                        </span>
                      )}

                      {isLocked && (
                        <span className="text-xs text-accent-600 dark:text-accent-400 font-medium group-hover:underline">
                          Click to unlock →
                        </span>
                      )}

                      {!isLocked && isNextItem && (
                        <span className="text-xs text-primary-600 dark:text-primary-400 font-medium group-hover:underline">
                          Click to start →
                        </span>
                      )}
                    </div>

                    {/* Desktop reattempt button - right aligned */}
                    {isCompleted && item.type === 'practice' && practiceScore !== null && !isPerfectScore && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => handleReattempt(item, index, e)}
                        className="text-xs px-2 py-1 h-auto hidden sm:inline-flex"
                      >
                        <RotateCw size={12} className="mr-1" />
                        Reattempt
                      </Button>
                    )}
                  </div>

                  {/* Mobile reattempt button - full width below pills */}
                  {isCompleted && item.type === 'practice' && practiceScore !== null && !isPerfectScore && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={(e) => handleReattempt(item, index, e)}
                      className="text-xs px-2 py-1 h-auto w-full sm:hidden"
                    >
                      <RotateCw size={12} className="mr-1" />
                      Reattempt to Improve
                    </Button>
                  )}
                </div>

                {item.subtopics.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Subtopics: {item.subtopics.map(st => formatTopicName(st)).join(', ')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Mock Test Section */}
      <div className="relative flex gap-4">
        {/* Timeline line connecting from last item */}
        <div className="absolute left-5 top-0 h-12 w-0.5 bg-gray-300 dark:bg-gray-700" />

        {/* Status indicator */}
        <div className="relative flex-shrink-0 mt-1">
          <div
            className={cn(
              'w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors',
              isMockTestUnlocked
                ? 'bg-gradient-to-br from-accent-500 to-yellow-500 border-accent-500 shadow-lg shadow-accent-500/50'
                : 'bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700'
            )}
          >
            {isMockTestUnlocked ? (
              <Trophy className="text-white" size={20} />
            ) : (
              <Lock className="text-gray-400" size={20} />
            )}
          </div>
        </div>

        {/* Mock Test content */}
        <div className="flex-1 pb-4">
          <div
            className={cn(
              'border-2 rounded-lg p-6 transition-all',
              isMockTestUnlocked
                ? 'bg-gradient-to-br from-accent-50 to-yellow-50 dark:from-accent-950 dark:to-yellow-950 border-accent-400 dark:border-accent-600 hover:shadow-xl hover:border-accent-500 cursor-pointer'
                : 'bg-gray-50 dark:bg-gray-900 border-gray-300 dark:border-gray-700 opacity-75'
            )}
            onClick={(e) => {
              // Prevent navigation if clicking on the button inside
              if ((e.target as HTMLElement).closest('button')) {
                return;
              }
              
              if (isMockTestUnlocked) {
                // Navigate to mock test instructions
                navigate('/mock-test/instructions', {
                  state: {
                    subject: subject,
                    studyPlanId: studyPlanId,
                  },
                });
              } else if (!isSubscribed) {
                // Redirect to subscription if not subscribed
                navigate('/subscribe');
              }
              // If subscribed but not all items completed, do nothing (show message)
            }}
          >
            <div className="flex items-start gap-4">
              <div
                className={cn(
                  'p-3 rounded-lg',
                  isMockTestUnlocked
                    ? 'bg-gradient-to-br from-accent-500 to-yellow-500 shadow-lg'
                    : 'bg-gray-200 dark:bg-gray-800'
                )}
              >
                <Trophy className={cn(
                  'w-6 h-6',
                  isMockTestUnlocked ? 'text-white' : 'text-gray-400'
                )} />
              </div>

              <div className="flex-1">
                <h3 className={cn(
                  'text-lg font-semibold mb-2',
                  isMockTestUnlocked
                    ? 'text-gray-900 dark:text-white'
                    : 'text-gray-500 dark:text-gray-400'
                )}>
                  {isMockTestUnlocked ? '🎉 Ready for Mock Test!' : '🔒 Mock Test Locked'}
                </h3>

                <p className={cn(
                  'text-sm mb-3 leading-relaxed',
                  isMockTestUnlocked
                    ? 'text-gray-700 dark:text-gray-300'
                    : 'text-gray-500 dark:text-gray-400'
                )}>
                  {isMockTestUnlocked
                    ? `Congratulations! You've completed all items in your ${subject === 'math' ? 'Math' : 'English'} study plan. Take a personalized mock test to evaluate your progress and get your predicted SAT score.`
                    : !isSubscribed
                      ? `Subscribe to Premium and complete all ${planItems.length} items in your study plan to unlock a personalized full-length mock test.`
                      : `Complete all ${planItems.length} items in your study plan to unlock a personalized full-length mock test tailored to your learning progress.`
                  }
                </p>

                {isMockTestUnlocked && (
                  <div className="flex items-center gap-2">
                    <Button
                      className="bg-gradient-to-r from-accent-500 to-yellow-500 hover:from-accent-600 hover:to-yellow-600 text-white font-semibold"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate('/mock-test/instructions', {
                          state: {
                            subject: subject,
                            studyPlanId: studyPlanId,
                          },
                        });
                      }}
                    >
                      Start Mock Test
                    </Button>
                    <span className="text-xs text-gray-600 dark:text-gray-400">
                      Full-length • {subject === 'math' ? 'Math' : 'English'} Section
                    </span>
                  </div>
                )}

                {!isMockTestUnlocked && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-gray-400" />
                        <span>{planItems.filter(i => i.completed).length} of {planItems.length} completed</span>
                      </div>
                    </div>
                    {!isSubscribed && (
                      <div className="flex items-center gap-1 text-xs text-accent-600 dark:text-accent-400 font-medium cursor-pointer hover:underline">
                        <Crown size={12} />
                        <span>Premium subscription required</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upgrade Banner for Free Tier Users - Only show when mock test is locked */}
      {hasLockedItems && !isSubscribed && (
        <div className="mt-8 p-6 bg-gradient-to-br from-accent-50 to-yellow-50 dark:from-accent-950 dark:to-yellow-950 border-2 border-accent-300 dark:border-accent-700 rounded-lg">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-shrink-0">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-accent-500 to-yellow-500 flex items-center justify-center shadow-lg">
                <Sparkles className="text-white" size={28} />
              </div>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                Unlock Mock Tests
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Subscribe to Premium to unlock personalized full-length mock tests and track your SAT score progress.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Button
                onClick={() => navigate('/subscribe')}
                className="bg-gradient-to-r from-accent-500 to-yellow-500 hover:from-accent-600 hover:to-yellow-600 text-white font-semibold"
              >
                <Crown size={16} className="mr-2" />
                Upgrade Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

