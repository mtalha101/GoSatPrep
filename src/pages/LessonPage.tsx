import { ArrowLeft, Bot, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import LessonChat from '../components/LessonChat';
import MobileLessonChat from '../components/MobileLessonChat';
import StreamingLessonContent from '../components/StreamingLessonContent';
import { useToast } from '../components/ui/Toast';
import { useAuth } from '../contexts/AuthContext';
import { completeLessonItem, fetchOrGenerateLesson } from '../lib/assessments';
import { formatTopicName } from '../lib/utils';

interface LessonState {
  section: 'math' | 'english';
  topic: string;
  subtopics: string[];
  studyPlanId?: string;
  planItemIndex?: number;
}

export default function LessonPage() {
  const { user, refreshProfile } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LessonState | undefined;
  const { showToast } = useToast();

  const [section] = useState<'math' | 'english'>(state?.section || 'math');
  const [topic] = useState<string>(state?.topic || '');
  const [subtopics] = useState<string[]>(state?.subtopics || []);
  const [studyPlanId] = useState<string | undefined>(state?.studyPlanId);
  const [planItemIndex] = useState<number | undefined>(state?.planItemIndex);
  const [currentSubtopic, setCurrentSubtopic] = useState<string>(state?.topic || '');
  const [lessonContent, setLessonContent] = useState<string>('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [nextSubtopic, setNextSubtopic] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isFading, setIsFading] = useState(false);
  const [navigationHistory, setNavigationHistory] = useState<string[]>([state?.topic || '']);
  const [isCompleting, setIsCompleting] = useState(false);
  const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);

  // Ref to track if a request is in progress
  const isLoadingRef = useRef(false);

  // Cache for loaded lessons to avoid re-streaming on navigation
  const lessonCacheRef = useRef<Record<string, { content: string; nextSubtopic: string | null }>>({});

  useEffect(() => {
    // Redirect if no state provided
    if (!state?.topic) {
      navigate('/dashboard');
      return;
    }
  }, [state, navigate]);

  useEffect(() => {
    if (currentSubtopic && !isLoadingRef.current) {
      loadLesson(currentSubtopic);
    }
  }, [currentSubtopic]);

  const loadLesson = async (current: string) => {
    // Prevent duplicate requests
    if (isLoadingRef.current) {
      console.log('Skipping duplicate request for:', current);
      return;
    }

    // Check if lesson is already cached
    const cachedLesson = lessonCacheRef.current[current];
    if (cachedLesson) {
      console.log('Loading from cache:', current);
      setLessonContent(cachedLesson.content);
      setNextSubtopic(cachedLesson.nextSubtopic);
      setIsFading(false);
      setError(null);
      return;
    }

    isLoadingRef.current = true;
    const requestId = Date.now();
    console.log(`[${requestId}] Starting lesson load for:`, current);

    // Clear content before loading new lesson
    setLessonContent('');
    setIsStreaming(true);
    setError(null);
    setNextSubtopic(null);
    setIsFading(false);

    let fullContent = '';
    let nextSubtopicValue: string | null = null;

    await fetchOrGenerateLesson(
      user?.id || '',
      section,
      topic,
      subtopics,
      current,
      // onChunk callback
      (chunk) => {
        if (chunk.type === 'content' && chunk.data) {
          // Append content chunk
          fullContent += chunk.data;
          setLessonContent((prev) => prev + chunk.data);
        } else if (chunk.type === 'next') {
          // Set next subtopic
          nextSubtopicValue = chunk.data || null;
          setNextSubtopic(nextSubtopicValue);
        } else if (chunk.type === 'done') {
          setIsStreaming(false);

          // Cache the completed lesson
          lessonCacheRef.current[current] = {
            content: fullContent,
            nextSubtopic: nextSubtopicValue,
          };
          console.log(`[${requestId}] Lesson cached for:`, current);
        }
      },
      // onComplete callback
      () => {
        console.log(`[${requestId}] Lesson loading complete`);
        setIsStreaming(false);
        isLoadingRef.current = false; // Reset the flag
      },
      // onError callback
      (err) => {
        console.error(`[${requestId}] Error loading lesson:`, err);
        setError(err.message || 'Failed to load lesson');
        setIsStreaming(false);
        isLoadingRef.current = false; // Reset the flag
      }
    );
  };

  const handleContinue = async () => {
    if (nextSubtopic) {
      // Fade out
      setIsFading(true);

      // Wait for fade out animation
      await new Promise(resolve => setTimeout(resolve, 300));

      // Update navigation history
      setNavigationHistory(prev => [...prev, nextSubtopic]);

      // Change subtopic (will trigger loadLesson which fades in)
      setCurrentSubtopic(nextSubtopic);
    }
  };

  const handlePrevious = async () => {
    if (navigationHistory.length > 1) {
      // Fade out
      setIsFading(true);

      // Wait for fade out animation
      await new Promise(resolve => setTimeout(resolve, 300));

      // Get previous subtopic
      const newHistory = [...navigationHistory];
      newHistory.pop(); // Remove current
      const previousSubtopic = newHistory[newHistory.length - 1];

      // Update history and subtopic
      setNavigationHistory(newHistory);
      setCurrentSubtopic(previousSubtopic);
    }
  };

  // Determine if we can go back
  const canGoBack = navigationHistory.length > 1;

  // Calculate progress (start at 0%, complete sections increase progress)
  const totalItems = 1 + subtopics.length; // Main topic + subtopics
  const currentProgress = ((navigationHistory.length - 1) / totalItems) * 100;

  const handleCompleteLesson = async () => {
    if (!user?.id || !studyPlanId || planItemIndex === undefined) {
      showToast('error', 'Unable to complete lesson. Missing required information.');
      return;
    }

    setIsCompleting(true);

    try {
      await completeLessonItem(user.id, studyPlanId, planItemIndex);

      // Refresh profile to get updated XP and study plan
      await refreshProfile();

      showToast('success', '🎉 Lesson completed! +10 XP');

      // Wait a moment for the toast to show, then navigate back
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } catch (error) {
      console.error('Error completing lesson:', error);
      showToast('error', 'Failed to complete lesson. Please try again.');
      setIsCompleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-800 px-3 sm:px-4 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-sm sm:text-base font-medium">Back to Dashboard</span>
          </Link>

          <div className="text-right hidden sm:block">
            <h1 className="text-sm sm:text-base font-heading font-bold text-gray-900 dark:text-white">
              {formatTopicName(topic)}
            </h1>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {section === 'math' ? 'Mathematics' : 'English'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content - Full Width Lesson */}
      <div className="px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex gap-6 justify-center">
          {/* Lesson Content - Right Aligned */}
          <div className="w-full max-w-4xl">
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="relative h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-500 ease-out rounded-full"
                  style={{ width: `${currentProgress}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-2 text-xs text-gray-600 dark:text-gray-400">
                <span>
                  Progress: {navigationHistory.length - 1} of {totalItems} sections completed
                </span>
                <span className="font-semibold text-primary-600 dark:text-primary-400">
                  {Math.round(currentProgress)}%
                </span>
              </div>
            </div>

            {/* Lesson Content */}
            <div className={`transition-opacity duration-300 ${isFading ? 'opacity-0' : 'opacity-100'}`}>
              <StreamingLessonContent
                content={lessonContent}
                isStreaming={isStreaming}
                nextSubtopic={nextSubtopic}
                onContinue={handleContinue}
                canGoBack={canGoBack}
                onPrevious={handlePrevious}
                error={error}
                onComplete={studyPlanId && planItemIndex !== undefined ? handleCompleteLesson : undefined}
                isCompleting={isCompleting}
              />
            </div>
          </div>

          {/* Empty Spacer for Chatbot on Desktop */}
          <div className="hidden md:block w-96 flex-shrink-0"></div>
        </div>
      </div>

      {/* Fixed AI Chatbot Box (Desktop Only) - Independent of page layout */}
      <aside className="hidden md:block fixed right-6 bottom-6 w-96 h-[calc(100dvh-120px)] rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-40 overflow-hidden">
        <LessonChat
          topic={formatTopicName(currentSubtopic)}
          subject={section}
          topicId={topic}
          subtopicId={currentSubtopic}
        />
      </aside>

      {/* Mobile - Floating AI Helper Button */}
      {!isMobileChatOpen && (
        <button
          onClick={() => setIsMobileChatOpen(true)}
          className="md:hidden fixed bottom-4 right-4 flex items-center gap-2 px-4 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-lg transition-colors z-40"
        >
          <Bot size={20} />
          <span className="font-medium">AI Helper</span>
        </button>
      )}

      {/* Mobile - Full Screen Chat Modal */}
      {isMobileChatOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-white dark:bg-gray-950 flex flex-col">
          {/* Mobile Chat Header */}
          <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
            <div className="flex items-center gap-2">
              <Bot className="text-primary-600 dark:text-primary-400" size={20} />
              <span className="font-semibold text-gray-900 dark:text-white">AI Helper</span>
            </div>
            <button
              onClick={() => setIsMobileChatOpen(false)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Mobile Chat Content */}
          <div className="flex-1 overflow-hidden">
            <MobileLessonChat
              topic={formatTopicName(currentSubtopic)}
              subject={section}
              topicId={topic}
              subtopicId={currentSubtopic}
            />
          </div>
        </div>
      )}
    </div>
  );
}

