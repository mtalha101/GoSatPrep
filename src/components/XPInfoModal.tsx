/**
 * Modal component that explains how the XP system works
 */

import Modal from './ui/Modal';
import { getLevelProgress } from '../lib/xp';

interface XPInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalXp: number;
}

export default function XPInfoModal({ isOpen, onClose, totalXp }: XPInfoModalProps) {
  const levelProgress = getLevelProgress(totalXp);
  const currentLevel = levelProgress.currentLevel;
  const xpNeeded = levelProgress.xpForNextLevel - totalXp;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Experience Points (XP)" size="lg">
      <div className="space-y-6">
        {/* Current XP and Level */}
        <div className="text-center p-6 bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-950 dark:to-accent-950 rounded-xl border-2 border-primary-200 dark:border-primary-800">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-5xl">🏆</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
            Level {currentLevel}
          </p>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-2">
            {totalXp.toLocaleString()} XP
          </p>
          {xpNeeded > 0 && (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {xpNeeded.toLocaleString()} XP needed for Level {currentLevel + 1}
            </p>
          )}
        </div>

        {/* How to Earn XP */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <span className="text-2xl">⭐</span>
            How to Earn XP
          </h3>
          <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <XPEarningMethod
              emoji="📚"
              activity="Complete a Lesson"
              xp="10 XP"
              description="Finish any lesson from your study plan"
            />
            <XPEarningMethod
              emoji="🎯"
              activity="Complete a Practice Test"
              xp="2 XP per correct answer"
              description="Earn more XP by answering correctly (e.g., 7/10 correct = 14 XP)"
            />
            <XPEarningMethod
              emoji="📝"
              activity="Complete a Mock Test"
              xp="5 XP per correct answer"
              description="Higher rewards for full-length tests (e.g., 40/50 correct = 200 XP)"
            />
          </div>
        </div>

        {/* Level System */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <span className="text-2xl">📊</span>
            Level System
          </h3>
          <div className="space-y-2">
            <LevelInfo
              level={1}
              xpRange="0 - 199 XP"
              description="Getting started on your learning journey"
            />
            <LevelInfo
              level={5}
              xpRange="2,500 - 3,599 XP"
              description="Building strong foundations"
            />
            <LevelInfo
              level={10}
              xpRange="10,000 - 12,099 XP"
              description="Mastering the material"
            />
            <LevelInfo
              level={20}
              xpRange="40,000+ XP"
              description="Expert level achievement"
            />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 italic">
            Level formula: Level = √(Total XP ÷ 100)
          </p>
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
              <span>Complete lessons regularly to build consistent XP</span>
            </li>
            <li className="flex gap-2">
              <span className="flex-shrink-0">✓</span>
              <span>Focus on accuracy in practice tests - more correct answers = more XP</span>
            </li>
            <li className="flex gap-2">
              <span className="flex-shrink-0">✓</span>
              <span>Mock tests offer the highest XP rewards - perfect for leveling up!</span>
            </li>
          </ul>
        </div>
      </div>
    </Modal>
  );
}

interface XPEarningMethodProps {
  emoji: string;
  activity: string;
  xp: string;
  description: string;
}

function XPEarningMethod({ emoji, activity, xp, description }: XPEarningMethodProps) {
  return (
    <div className="flex gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
      <span className="text-2xl flex-shrink-0">{emoji}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="font-semibold text-gray-900 dark:text-white text-sm">
            {activity}
          </span>
          <span className="text-xs font-bold text-primary-600 dark:text-primary-400 bg-primary-100 dark:bg-primary-900 px-2 py-0.5 rounded">
            {xp}
          </span>
        </div>
        <p className="text-xs text-gray-600 dark:text-gray-400">
          {description}
        </p>
      </div>
    </div>
  );
}

interface LevelInfoProps {
  level: number;
  xpRange: string;
  description: string;
}

function LevelInfo({ level, xpRange, description }: LevelInfoProps) {
  return (
    <div className="p-3 rounded-lg border bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
          <span className="text-white font-bold text-lg">{level}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="font-semibold text-gray-900 dark:text-white text-sm">
              Level {level}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({xpRange})
            </span>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

