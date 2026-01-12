/**
 * Modal component that explains how the streak system works
 */

import Modal from './ui/Modal';

interface StreakInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStreak: number;
  currentEmoji: string;
}

export default function StreakInfoModal({ isOpen, onClose, currentStreak, currentEmoji }: StreakInfoModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Study Streak" size="lg">
      <div className="space-y-6">
        {/* Current Streak */}
        <div className="text-center p-6 bg-gradient-to-br from-accent-50 to-yellow-50 dark:from-accent-950 dark:to-yellow-950 rounded-xl border-2 border-accent-200 dark:border-accent-800">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-5xl">{currentEmoji}</span>
            <span className="text-5xl">🔥</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            {currentStreak} Day{currentStreak !== 1 ? 's' : ''}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Your current streak
          </p>
        </div>

        {/* How It Works */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <span className="text-2xl">📚</span>
            How Streaks Work
          </h3>
          <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <div className="flex gap-3">
              <span className="text-primary-500 font-semibold flex-shrink-0">•</span>
              <p>Complete at least <strong>one lesson or practice test</strong> each day to maintain your streak</p>
            </div>
            <div className="flex gap-3">
              <span className="text-primary-500 font-semibold flex-shrink-0">•</span>
              <p>Your streak counts <strong>consecutive days</strong> of activity (no gaps allowed)</p>
            </div>
            <div className="flex gap-3">
              <span className="text-primary-500 font-semibold flex-shrink-0">•</span>
              <p>You have until the <strong>end of tomorrow</strong> to maintain your streak (1-day grace period)</p>
            </div>
            <div className="flex gap-3">
              <span className="text-primary-500 font-semibold flex-shrink-0">•</span>
              <p>If you miss 2+ days, your streak <strong>resets to 0</strong> and starts over</p>
            </div>
            <div className="flex gap-3">
              <span className="text-primary-500 font-semibold flex-shrink-0">•</span>
              <p>Multiple completions in one day count as <strong>just 1 day</strong> toward your streak</p>
            </div>
          </div>
        </div>

        {/* Streak Levels */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <span className="text-2xl">🏆</span>
            Streak Levels
          </h3>
          <div className="space-y-2">
            <StreakLevel
              emoji="🎯"
              days="0 days"
              status="Getting Started"
              message="Start your learning streak today!"
              color="gray"
            />
            <StreakLevel
              emoji="🌟"
              days="1 day"
              status="New Streak"
              message="Great start! Keep it going tomorrow!"
              color="blue"
            />
            <StreakLevel
              emoji="🔥"
              days="2-6 days"
              status="Building"
              message="Building momentum! Keep it up!"
              color="orange"
            />
            <StreakLevel
              emoji="🚀"
              days="7-29 days"
              status="Strong"
              message="Amazing streak! You're on fire!"
              color="purple"
            />
            <StreakLevel
              emoji="👑"
              days="30+ days"
              status="Legendary"
              message="Legendary dedication! Incredible!"
              color="yellow"
            />
          </div>
        </div>

        {/* Tips */}
        <div className="bg-primary-50 dark:bg-primary-950 border border-primary-200 dark:border-primary-800 rounded-lg p-4">
          <h3 className="text-base font-semibold text-primary-900 dark:text-primary-100 mb-2 flex items-center gap-2">
            <span className="text-xl">💡</span>
            Pro Tips
          </h3>
          <ul className="space-y-2 text-sm text-primary-800 dark:text-primary-200">
            <li className="flex gap-2">
              <span className="flex-shrink-0">✓</span>
              <span>Set a daily reminder to complete at least one lesson</span>
            </li>
            <li className="flex gap-2">
              <span className="flex-shrink-0">✓</span>
              <span>Even 10-15 minutes a day keeps your streak alive</span>
            </li>
            <li className="flex gap-2">
              <span className="flex-shrink-0">✓</span>
              <span>Aim for consistency over quantity - daily practice matters most!</span>
            </li>
          </ul>
        </div>
      </div>
    </Modal>
  );
}

interface StreakLevelProps {
  emoji: string;
  days: string;
  status: string;
  message: string;
  color: 'gray' | 'blue' | 'orange' | 'purple' | 'yellow';
}

function StreakLevel({ emoji, days, status, message, color }: StreakLevelProps) {
  const colorClasses = {
    gray: 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700',
    blue: 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800',
    orange: 'bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800',
    purple: 'bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800',
    yellow: 'bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800',
  };

  return (
    <div className={`p-3 rounded-lg border ${colorClasses[color]}`}>
      <div className="flex items-start gap-3">
        <span className="text-2xl flex-shrink-0">{emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-semibold text-gray-900 dark:text-white text-sm">
              {status}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({days})
            </span>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}

