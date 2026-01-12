import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import 'katex/dist/katex.min.css';
import { BookOpen, ChevronDown, ChevronUp, Flame, Loader2, Lock, MessageSquare, Sparkles, Trophy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import NextItemBanner from '../components/NextItemBanner';
import StreakInfoModal from '../components/StreakInfoModal';
import StudyPlanCompletionModal from '../components/StudyPlanCompletionModal';
import StudyPlanRoadmap from '../components/StudyPlanRoadmap';
import XPInfoModal from '../components/XPInfoModal';
import Button from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import Loading from '../components/ui/Loading';
import Progress from '../components/ui/Progress';
import { useToast } from '../components/ui/Toast';
import { useAuth } from '../contexts/AuthContext';
import { useSubscription } from '../contexts/SubscriptionContext';
import { getLatestStudyPlan, getStudyPlanById, getStudyPlanIdForSubject } from '../lib/assessments';
import { db } from '../lib/firebase';
import { calculateStreak, getStreakStatus } from '../lib/streak';
import { StudyPlan } from '../types/database.types';

export default function DashboardPage() {
  const { profile, user } = useAuth();
  const { showToast } = useToast();
  const { isSubscribed } = useSubscription();
  const [selectedTab, setSelectedTab] = useState<'math' | 'english'>('math');
  const [mathPlan, setMathPlan] = useState<StudyPlan | null>(null);
  const [englishPlan, setEnglishPlan] = useState<StudyPlan | null>(null);
  const [loading, setLoading] = useState(true);
  const [isProgressCollapsed, setIsProgressCollapsed] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  const [isStreakModalOpen, setIsStreakModalOpen] = useState(false);
  const [isXPModalOpen, setIsXPModalOpen] = useState(false);
  const [completedPlanModalData, setCompletedPlanModalData] = useState<{
    subject: 'math' | 'english';
    predictedScore: number | undefined;
  } | null>(null);

  useEffect(() => {
    const fetchStudyPlans = async () => {
      if (!user || !user.id) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        // Get study plan IDs from completed assessments
        const mathStudyPlanId = getStudyPlanIdForSubject(profile?.completedAssessments, 'math');
        const englishStudyPlanId = getStudyPlanIdForSubject(profile?.completedAssessments, 'english');

        // Fetch study plans by ID if available, otherwise fallback to latest
        const [math, english] = await Promise.all([
          mathStudyPlanId
            ? getStudyPlanById(user.id, mathStudyPlanId)
            : getLatestStudyPlan(user.id, 'math'),
          englishStudyPlanId
            ? getStudyPlanById(user.id, englishStudyPlanId)
            : getLatestStudyPlan(user.id, 'english'),
        ]);

        setMathPlan(math);
        setEnglishPlan(english);
      } catch (error) {
        console.error('Error fetching study plans:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudyPlans();
  }, [user, profile?.completedAssessments, profile?.totalXp]); // Added totalXp to trigger refetch when XP changes

  // Check for completed study plans and show modal
  useEffect(() => {
    if (loading || !user?.id) return;

    // Check math plan
    if (mathPlan && mathPlan.status === 'completed') {
      const shownKey = `studyPlanCompleted_${user.id}_${mathPlan.id}`;
      const hasShownModal = localStorage.getItem(shownKey);

      if (!hasShownModal) {
        setCompletedPlanModalData({
          subject: 'math',
          predictedScore: mathPlan.currentPredictedMathScore,
        });
        localStorage.setItem(shownKey, 'true');
        return; // Show only one modal at a time
      }
    }

    // Check english plan
    if (englishPlan && englishPlan.status === 'completed') {
      const shownKey = `studyPlanCompleted_${user.id}_${englishPlan.id}`;
      const hasShownModal = localStorage.getItem(shownKey);

      if (!hasShownModal) {
        setCompletedPlanModalData({
          subject: 'english',
          predictedScore: englishPlan.currentPredictedEnglishScore,
        });
        localStorage.setItem(shownKey, 'true');
      }
    }
  }, [mathPlan, englishPlan, loading, user?.id]);

  const currentPlan = selectedTab === 'math' ? mathPlan : englishPlan;
  const nextItem = currentPlan?.planItems.find(item => !item.completed) || null;
  const nextItemIndex = currentPlan?.planItems.findIndex(item => !item.completed) ?? -1;
  
  // Poll for study plan status when generating
  const pollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Poll for study plan updates when status is generating
  useEffect(() => {
    const pollStudyPlan = async (subject: 'math' | 'english', planId: string | null) => {
      if (!user?.id || !planId) return;

      try {
        // Get the latest study plan (it might have been regenerated)
        const latestPlan = await getLatestStudyPlan(user.id, subject);
        
        if (latestPlan && latestPlan.status !== 'generating') {
          // Status changed from generating to something else, update state
          if (subject === 'math') {
            setMathPlan(latestPlan);
          } else {
            setEnglishPlan(latestPlan);
          }
          
          // Stop polling
          if (pollIntervalRef.current) {
            clearInterval(pollIntervalRef.current);
            pollIntervalRef.current = null;
          }
          
          if (latestPlan.status === 'in_progress') {
            showToast('success', `Your new ${subject === 'math' ? 'Math' : 'English'} study plan is ready!`);
          }
        }
      } catch (error) {
        console.error('Error polling study plan:', error);
      }
    };

    // Check if current plan is generating
    if (currentPlan?.status === 'generating') {
      // Start polling every 5 seconds
      pollIntervalRef.current = setInterval(() => {
        pollStudyPlan(selectedTab, currentPlan.id);
      }, 5000);
      
      return () => {
        if (pollIntervalRef.current) {
          clearInterval(pollIntervalRef.current);
          pollIntervalRef.current = null;
        }
      };
    } else {
      // Stop polling if not generating
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
        pollIntervalRef.current = null;
      }
    }
  }, [currentPlan?.status, currentPlan?.id, selectedTab, user?.id, showToast]);

  // Calculate current streak from study plans
  const studyPlans = [mathPlan, englishPlan].filter((plan): plan is StudyPlan => plan !== null);
  const currentStreak = calculateStreak(studyPlans);
  const streakStatus = getStreakStatus(currentStreak);

  // Calculate overall metrics
  // For math plan, use currentPredictedMathScore; for english plan, use currentPredictedEnglishScore
  const mathScore = mathPlan?.subject === 'math'
    ? mathPlan?.currentPredictedMathScore
    : undefined;
  const englishScore = englishPlan?.subject === 'english'
    ? englishPlan?.currentPredictedEnglishScore
    : undefined;

  const hasMathPlan = mathPlan !== null;
  const hasEnglishPlan = englishPlan !== null;
  const hasMathScore = mathScore !== undefined && mathScore !== null;
  const hasEnglishScore = englishScore !== undefined && englishScore !== null;
  const predictedTotalScore = (mathScore || 0) + (englishScore || 0);

  console.log('Dashboard Debug:', {
    mathPlan: mathPlan?.id,
    englishPlan: englishPlan?.id,
    mathScore,
    englishScore,
    hasMathPlan,
    hasEnglishPlan
  });

  // Get latest AI feedback from completed practice items for each subject
  const getLatestAiFeedback = (plan: StudyPlan | null): string | null => {
    if (!plan?.planItems) return null;

    const practiceItems = plan.planItems
      .filter(item =>
        item.type === 'practice' &&
        item.completed &&
        item.completedAt &&
        item.aiFeedback &&
        item.aiFeedback.trim().length > 0
      )
      .map(item => ({
        completedAt: item.completedAt instanceof Date ? item.completedAt : new Date(item.completedAt!),
        aiFeedback: item.aiFeedback!
      }))
      .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());

    return practiceItems.length > 0 ? practiceItems[0].aiFeedback : null;
  };

  const mathAiFeedback = getLatestAiFeedback(mathPlan);
  const englishAiFeedback = getLatestAiFeedback(englishPlan);
  const currentAiFeedback = selectedTab === 'math' ? mathAiFeedback : englishAiFeedback;

  const handleFeedbackSubmit = async () => {
    if (!feedbackText.trim() || !user) return;

    setIsSubmittingFeedback(true);

    try {
      // Save feedback to Firestore with metadata
      await addDoc(collection(db, 'feedback'), {
        userId: user.id,
        userEmail: user.email || null,
        displayName: profile?.displayName || null,
        feedbackText: feedbackText.trim(),
        timestamp: serverTimestamp(),
        // Additional metadata
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        screenResolution: `${window.screen.width}x${window.screen.height}`,
        // User context
        currentTab: selectedTab,
        totalXp: profile?.totalXp || 0,
        studyStreak: profile?.studyStreak || 0,
        hasMathPlan: mathPlan !== null,
        hasEnglishPlan: englishPlan !== null,
        mathProgress: mathPlan ? Math.round(((mathPlan.planItems.filter(i => i.completed).length) / mathPlan.planItems.length) * 100) : null,
        englishProgress: englishPlan ? Math.round(((englishPlan.planItems.filter(i => i.completed).length) / englishPlan.planItems.length) * 100) : null,
      });

      // Show success toast notification
      showToast('success', 'Thank you! Your feedback has been submitted successfully.');

      setFeedbackSubmitted(true);

      // Reset after 3 seconds
      setTimeout(() => {
        setFeedbackText('');
        setFeedbackSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error('Error submitting feedback:', error);
      showToast('error', 'Failed to submit feedback. Please try again.');
    } finally {
      setIsSubmittingFeedback(false);
    }
  };

  // Calculate completion percentages
  const mathCompleted = mathPlan?.planItems.filter(i => i.completed).length || 0;
  const mathTotal = mathPlan?.planItems.length || 1;
  const mathProgress = mathPlan ? Math.round((mathCompleted / mathTotal) * 100) : 0;

  const englishCompleted = englishPlan?.planItems.filter(i => i.completed).length || 0;
  const englishTotal = englishPlan?.planItems.length || 1;
  const englishProgress = englishPlan ? Math.round((englishCompleted / englishTotal) * 100) : 0;

  // Calculate overall progress based on which plans exist
  let overallProgress = 0;
  if (hasMathPlan && hasEnglishPlan) {
    overallProgress = Math.round((mathProgress + englishProgress) / 2);
  } else if (hasMathPlan) {
    overallProgress = mathProgress;
  } else if (hasEnglishPlan) {
    overallProgress = englishProgress;
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-gray-900 dark:text-white">
            Welcome back, {profile?.displayName}!
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-0.5 sm:mt-1">
            Keep up the great work on your SAT preparation
          </p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setIsStreakModalOpen(true)}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 bg-accent-100 dark:bg-accent-950 rounded-lg cursor-pointer hover:bg-accent-200 dark:hover:bg-accent-900 transition-colors"
            title="Click to learn more about streaks"
          >
            <span className="text-base sm:text-lg">{streakStatus.emoji}</span>
            <Flame className="text-accent-600 dark:text-accent-400 w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm font-semibold text-accent-700 dark:text-accent-300">
              {currentStreak} day{currentStreak !== 1 ? 's' : ''} streak
            </span>
          </button>
          <button
            onClick={() => setIsXPModalOpen(true)}
            className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 md:px-4 py-1.5 sm:py-2 bg-primary-100 dark:bg-primary-950 rounded-lg cursor-pointer hover:bg-primary-200 dark:hover:bg-primary-900 transition-colors"
            title="Click to learn more about XP"
          >
            <Trophy className="text-primary-600 dark:text-primary-400 w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm font-semibold text-primary-700 dark:text-primary-300">
              {profile?.totalXp || 0} XP
            </span>
          </button>
        </div>
      </div>

      {/* Main Content - Two Column Layout */}
      <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Left Section - Study Plan Roadmap (67%) */}
        <div className="lg:col-span-2 order-1 lg:order-1">
          <div className="space-y-4">
            {/* Subject Tabs */}
            <div className="flex gap-2 border-b border-gray-200 dark:border-gray-800">
              <button
                onClick={() => setSelectedTab('math')}
                className={`px-6 py-3 font-medium text-sm sm:text-base transition-colors relative ${selectedTab === 'math'
                  ? 'text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
              >
                Mathematics
                {selectedTab === 'math' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 dark:bg-primary-400" />
                )}
              </button>
              <button
                onClick={() => setSelectedTab('english')}
                className={`px-6 py-3 font-medium text-sm sm:text-base transition-colors relative ${selectedTab === 'english'
                  ? 'text-primary-600 dark:text-primary-400'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
              >
                English
                {selectedTab === 'english' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 dark:bg-primary-400" />
                )}
              </button>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="py-12 flex justify-center">
                <Loading />
              </div>
            )}

            {/* Content */}
            {!loading && (
              <>
                {/* AI Feedback */}
                {currentAiFeedback && (
                  <Card className="mb-4 border-l-4 border-l-primary-500 dark:border-l-primary-400">
                    <CardBody className="p-5">
                      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                          rehypePlugins={[rehypeKatex]}
                        >
                          {currentAiFeedback}
                        </ReactMarkdown>
                      </div>
                    </CardBody>
                  </Card>
                )}

                {/* Next Item Banner */}
                <NextItemBanner
                  nextItem={nextItem}
                  subject={selectedTab}
                  studyPlanId={currentPlan?.id}
                  nextItemIndex={nextItemIndex >= 0 ? nextItemIndex : undefined}
                />

                {/* Roadmap */}
                {currentPlan ? (
                  currentPlan.status === 'generating' ? (
                    <div className="text-center py-16 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 backdrop-blur-sm rounded-lg border border-blue-200 dark:border-blue-800">
                      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 mb-6 animate-pulse">
                        <Sparkles className="text-white" size={40} />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        Creating Your Next Study Plan
                      </h3>
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <Loader2 className="animate-spin text-blue-600 dark:text-blue-400" size={20} />
                        <p className="text-lg text-gray-700 dark:text-gray-300">
                          AI is analyzing your progress and crafting a personalized plan...
                        </p>
                      </div>
                      <div className="max-w-md mx-auto space-y-2 text-sm text-gray-600 dark:text-gray-400">
                        <p>
                          We're reviewing your completed study plan, mock test results, and practice performance
                          to identify areas for improvement.
                        </p>
                        <p className="font-medium text-gray-700 dark:text-gray-300 mt-4">
                          This usually takes 2-3 minutes. We'll notify you when it's ready!
                        </p>
                      </div>
                      <div className="mt-8 flex justify-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/50 rounded-full text-blue-700 dark:text-blue-300 text-sm">
                          <Loader2 className="animate-spin" size={16} />
                          <span>Generating your personalized plan...</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <StudyPlanRoadmap
                      planItems={currentPlan.planItems}
                      subject={selectedTab}
                      studyPlanId={currentPlan.id}
                      userId={user?.id}
                    />
                  )
                ) : (
                  <div className="text-center py-12 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm rounded-lg border border-white/20 dark:border-gray-700/20">
                    <BookOpen className="mx-auto mb-4 text-gray-400" size={48} />
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      No study plan available for {selectedTab === 'math' ? 'Mathematics' : 'English'}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
                      Complete your diagnostic assessment to generate a personalized study plan
                    </p>
                    <Link to={`/onboarding?subject=${selectedTab}`}>
                      <Button size="lg" className="mt-2">
                        Take {selectedTab === 'math' ? 'Math' : 'English'} Assessment
                      </Button>
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Right Section - Progress Summary (33%) */}
        <div className="lg:col-span-1 order-2 lg:order-2">
          {!loading && (
            <Card>
              <CardBody className="p-4 sm:p-6">
                {/* Mobile collapse button */}
                <button
                  onClick={() => setIsProgressCollapsed(!isProgressCollapsed)}
                  className="lg:hidden w-full flex items-center justify-between mb-4 text-left"
                >
                  <h2 className="text-lg font-heading font-semibold text-gray-900 dark:text-white">
                    Progress Summary
                  </h2>
                  {isProgressCollapsed ? <ChevronDown size={20} /> : <ChevronUp size={20} />}
                </button>

                <h2 className="hidden lg:block text-lg font-heading font-semibold text-gray-900 dark:text-white mb-4">
                  Progress Summary
                </h2>

                {/* Locked State for Non-Subscribed Users */}
                {!isSubscribed ? (
                  <div className={`${isProgressCollapsed ? 'hidden lg:block' : 'block'}`}>
                    <div className="text-center py-12">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 rounded-full mb-4">
                        <Lock className="text-primary-600 dark:text-primary-400" size={32} />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Premium Feature
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 px-4">
                        Unlock detailed progress tracking and predicted SAT scores
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mb-6 px-4">
                        Get personalized insights and track your journey to your target score
                      </p>
                      <Link to="/subscribe">
                        <Button size="sm" className="w-full max-w-[200px]">
                          Upgrade to Premium
                        </Button>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className={`space-y-6 ${isProgressCollapsed ? 'hidden lg:block' : 'block'}`}>
                    {/* No Assessment Message */}
                    {!hasMathPlan && !hasEnglishPlan && (
                      <div className="text-center py-8">
                        <BookOpen className="mx-auto mb-3 text-gray-400" size={40} />
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                          Take an assessment test to view your predicted scores
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mb-4">
                          Complete the diagnostic assessment to generate your personalized study plan
                        </p>
                        <div className="flex flex-col sm:flex-row gap-2 justify-center">
                          <Link to="/onboarding?subject=math">
                            <Button size="sm" className="w-full sm:w-auto">
                              Math Assessment
                            </Button>
                          </Link>
                          <Link to="/onboarding?subject=english">
                            <Button size="sm" className="w-full sm:w-auto">
                              English Assessment
                            </Button>
                          </Link>
                        </div>
                      </div>
                    )}

                    {/* Predicted SAT Score */}
                    <div className="text-center pb-6 border-b border-gray-200 dark:border-gray-800">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        Predicted SAT Score
                      </p>
                      {hasMathScore && hasEnglishScore ? (
                        <>
                          <p className="text-4xl font-bold text-primary-600 dark:text-primary-400">
                            {predictedTotalScore}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                            out of 1600
                          </p>
                        </>
                      ) : (
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                          Complete assessments for both Math and English to see your predicted score
                        </p>
                      )}
                    </div>

                    {/* Overall Progress */}
                    {(hasMathPlan || hasEnglishPlan) && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Overall Progress
                          </p>
                          <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                            {overallProgress}%
                          </span>
                        </div>
                        <Progress value={overallProgress} className="h-2.5" />
                      </div>
                    )}

                    {/* Math Performance */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Math
                        </p>
                        {hasMathPlan && (
                          <span className="text-base font-bold text-secondary-600 dark:text-secondary-400">
                            {mathScore || 'N/A'}
                          </span>
                        )}
                      </div>
                      {hasMathPlan ? (
                        <>
                          <Progress value={mathProgress} color="secondary" className="h-2.5 mb-1" />
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {mathCompleted} of {mathTotal} items completed
                          </p>
                        </>
                      ) : (
                        <Link to="/onboarding?subject=math">
                          <Button size="sm" variant="outline" className="w-full">
                            Take Assessment
                          </Button>
                        </Link>
                      )}
                    </div>

                    {/* English Performance */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          English
                        </p>
                        {hasEnglishPlan && (
                          <span className="text-base font-bold text-primary-600 dark:text-primary-400">
                            {englishScore || 'N/A'}
                          </span>
                        )}
                      </div>
                      {hasEnglishPlan ? (
                        <>
                          <Progress value={englishProgress} color="primary" className="h-2.5 mb-1" />
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {englishCompleted} of {englishTotal} items completed
                          </p>
                        </>
                      ) : (
                        <Link to="/onboarding?subject=english">
                          <Button size="sm" variant="outline" className="w-full">
                            Take Assessment
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          )}

          {!loading && (
            <>
              {/* Feedback Box */}
              <Card className="mt-4 sm:mt-6">
                <CardBody className="p-4 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <MessageSquare className="text-primary-600 dark:text-primary-400 w-5 h-5" />
                    <h2 className="text-lg font-heading font-semibold text-gray-900 dark:text-white">
                      Send Feedback
                    </h2>
                  </div>

                  {feedbackSubmitted ? (
                    <div className="text-center py-6">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full mb-3">
                        <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        Thank you for your feedback!
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        We appreciate your input
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <textarea
                        value={feedbackText}
                        onChange={(e) => setFeedbackText(e.target.value)}
                        placeholder="Share your thoughts, suggestions, or report issues..."
                        className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 focus:border-transparent resize-none"
                        rows={4}
                      />
                      <Button
                        onClick={handleFeedbackSubmit}
                        disabled={!feedbackText.trim() || isSubmittingFeedback}
                        size="sm"
                        className="w-full"
                      >
                        {isSubmittingFeedback ? 'Submitting...' : 'Submit Feedback'}
                      </Button>
                    </div>
                  )}
                </CardBody>
              </Card>
            </>
          )}
        </div>
      </div>

      {/* Streak Info Modal */}
      <StreakInfoModal
        isOpen={isStreakModalOpen}
        onClose={() => setIsStreakModalOpen(false)}
        currentStreak={currentStreak}
        currentEmoji={streakStatus.emoji}
      />

      {/* XP Info Modal */}
      <XPInfoModal
        isOpen={isXPModalOpen}
        onClose={() => setIsXPModalOpen(false)}
        totalXp={profile?.totalXp || 0}
      />

      {/* Study Plan Completion Modal */}
      {completedPlanModalData && user?.id && (
        <StudyPlanCompletionModal
          isOpen={!!completedPlanModalData}
          onClose={() => setCompletedPlanModalData(null)}
          subject={completedPlanModalData.subject}
          predictedScore={completedPlanModalData.predictedScore}
          userId={user.id}
          onRegenerateStarted={() => {
            // Trigger refetch of study plans to show generating status
            const fetchStudyPlans = async () => {
              if (!user?.id) return;
              try {
                const mathStudyPlanId = getStudyPlanIdForSubject(profile?.completedAssessments, 'math');
                const englishStudyPlanId = getStudyPlanIdForSubject(profile?.completedAssessments, 'english');
                const [math, english] = await Promise.all([
                  mathStudyPlanId
                    ? getStudyPlanById(user.id, mathStudyPlanId)
                    : getLatestStudyPlan(user.id, 'math'),
                  englishStudyPlanId
                    ? getStudyPlanById(user.id, englishStudyPlanId)
                    : getLatestStudyPlan(user.id, 'english'),
                ]);
                setMathPlan(math);
                setEnglishPlan(english);
              } catch (error) {
                console.error('Error fetching study plans:', error);
              }
            };
            fetchStudyPlans();
          }}
        />
      )}
    </div>
  );
}
