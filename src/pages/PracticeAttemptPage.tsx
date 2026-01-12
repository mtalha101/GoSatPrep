import 'katex/dist/katex.min.css';
import { ArrowLeft, Bot, Brain, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import MobilePracticeChat from '../components/MobilePracticeChat';
import PracticeChat from '../components/PracticeChat';
import SequentialLoadingMessages from '../components/SequentialLoadingMessages';
import Button from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import Loading from '../components/ui/Loading';
import Progress from '../components/ui/Progress';
import { useToast } from '../components/ui/Toast';
import { useAuth } from '../contexts/AuthContext';
import { analyzePracticeAttempt, completePracticeItem, generatePracticeTest, savePracticeAttempt, type PracticeTest } from '../lib/assessments';
import { formatTopicName } from '../lib/utils';

interface PracticeAttemptState {
    subject: string;
    topicId: string;
    subtopicIds: string[];
    difficulty: 'easy' | 'medium' | 'hard';
    studyPlanId?: string;
    planItemIndex?: number;
}

export default function PracticeAttemptPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { showToast } = useToast();
    const { user, refreshProfile } = useAuth();
    const state = location.state as PracticeAttemptState | undefined;

    const [practiceTest, setPracticeTest] = useState<PracticeTest | null>(null);
    const [practiceTestId, setPracticeTestId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
    const [questionTimeSpent, setQuestionTimeSpent] = useState<{ [key: number]: number }>({}); // Time in seconds
    const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now()); // Timestamp when question started
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisComplete, setAnalysisComplete] = useState(false);
    const [isMobileChatOpen, setIsMobileChatOpen] = useState(false);

    useEffect(() => {
        // Redirect if no state provided
        if (!state?.subject || !state?.topicId || !state?.subtopicIds || !state?.difficulty) {
            showToast('error', 'Invalid practice session. Please try again.');
            navigate('/dashboard');
            return;
        }

        // Fetch practice test
        const fetchPracticeTest = async () => {
            setLoading(true);
            try {
                const result = await generatePracticeTest(
                    state.subject,
                    state.topicId,
                    state.subtopicIds,
                    state.difficulty
                );

                if (result.success && result.practiceTest) {
                    setPracticeTest(result.practiceTest);
                    setPracticeTestId(result.practiceTestId || null);
                } else {
                    showToast('error', result.error || 'Failed to load practice test');
                    navigate('/dashboard');
                }
            } catch (error) {
                console.error('Error fetching practice test:', error);
                showToast('error', 'Failed to load practice test');
                navigate('/dashboard');
            } finally {
                setLoading(false);
            }
        };

        fetchPracticeTest();
    }, [state, navigate, showToast]);

    // Track time spent on each question
    useEffect(() => {
        // Reset start time when question changes
        setQuestionStartTime(Date.now());

        // Cleanup: Save time when component unmounts or question changes
        return () => {
            const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
            if (timeSpent > 0) {
                setQuestionTimeSpent(prev => ({
                    ...prev,
                    [currentQuestion]: (prev[currentQuestion] || 0) + timeSpent
                }));
            }
        };
    }, [currentQuestion]);

    // Function to save time spent on current question before navigating
    const saveCurrentQuestionTime = () => {
        const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000); // Convert to seconds
        setQuestionTimeSpent(prev => ({
            ...prev,
            [currentQuestion]: (prev[currentQuestion] || 0) + timeSpent
        }));
    };

    // Show analysis loading screen
    if (isAnalyzing && !analysisComplete) {
        return (
            <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-3 sm:px-4 py-4 sm:py-6">
                <div className="max-w-2xl w-full">
                    <Card>
                        <CardBody className="text-center space-y-4 sm:space-y-6 p-6 sm:p-8 md:p-12">
                            <div className="bg-primary-500 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto">
                                <Brain className="text-white w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" size={24} />
                            </div>
                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-gray-900 dark:text-white">
                                Analyzing Your Performance
                            </h1>
                            <SequentialLoadingMessages
                                isLoading={isAnalyzing}
                                messages={[
                                    'Analyzing your attempt...',
                                    'Checking weak points...',
                                    'Creating feedback...',
                                    'Updating your roadmap...'
                                ]}
                            />
                        </CardBody>
                    </Card>
                </div>
            </div>
        );
    }

    if (loading || !practiceTest) {
        return (
            <div className="h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
                <div className="text-center">
                    <Loading />
                    <p className="text-gray-600 dark:text-gray-400 mt-4">Loading practice test...</p>
                </div>
            </div>
        );
    }

    const question = practiceTest.questions[currentQuestion];
    const totalQuestions = practiceTest.questions.length;
    const progress = ((currentQuestion + 1) / totalQuestions) * 100;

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

                    <div className="text-right">
                        <h1 className="text-sm sm:text-base font-heading font-bold text-gray-900 dark:text-white">
                            {formatTopicName(state?.topicId || '')}
                        </h1>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                            Practice - {state?.difficulty.charAt(0).toUpperCase()}{state?.difficulty.slice(1)}
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">
                <div className="flex gap-6 justify-center">
                    {/* Quiz Content */}
                    <div className="w-full max-w-4xl">
                        {/* Progress Bar */}
                        <div className="mb-6">
                            <Progress value={progress} className="h-2" />
                            <div className="flex items-center justify-between mt-2 text-xs text-gray-600 dark:text-gray-400">
                                <span>Question {currentQuestion + 1} of {totalQuestions}</span>
                                <span className="font-semibold text-primary-600 dark:text-primary-400">
                                    {Math.round(progress)}%
                                </span>
                            </div>
                        </div>

                        <Card>
                            <CardBody className="p-4 sm:p-6 md:p-8">
                                <div className="space-y-6">
                                    {/* Question */}
                                    <div>
                                        <h3 className="text-base sm:text-lg md:text-xl font-medium text-gray-900 dark:text-white mb-4 sm:mb-6">
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                                rehypePlugins={[rehypeKatex]}
                                            >
                                                {question.questionText}
                                            </ReactMarkdown>
                                        </h3>

                                        {/* Options */}
                                        <div className="space-y-3">
                                            {question.options.map((option) => (
                                                <button
                                                    key={option.label}
                                                    onClick={() => {
                                                        setSelectedOption(option.label);
                                                        setSelectedAnswers({ ...selectedAnswers, [currentQuestion]: option.label });
                                                    }}
                                                    className={`w-full text-left p-3 sm:p-4 rounded-lg border-2 transition-colors text-sm sm:text-base ${selectedOption === option.label
                                                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-950'
                                                        : 'border-gray-200 dark:border-gray-700 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950'
                                                        }`}
                                                >
                                                    <span className="font-medium text-gray-900 dark:text-white">
                                                        <ReactMarkdown
                                                            remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                                            rehypePlugins={[rehypeKatex]}
                                                        >
                                                            {`${option.label}. ${option.text}`}
                                                        </ReactMarkdown>
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Navigation Buttons */}
                                    <div className="flex flex-col sm:flex-row justify-between gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                                        <Button
                                            variant="ghost"
                                            disabled={currentQuestion === 0}
                                            onClick={() => {
                                                if (currentQuestion > 0) {
                                                    saveCurrentQuestionTime();
                                                    setCurrentQuestion(currentQuestion - 1);
                                                    setSelectedOption(selectedAnswers[currentQuestion - 1] || null);
                                                }
                                            }}
                                            className="hidden sm:inline-flex"
                                        >
                                            Previous
                                        </Button>
                                        <div className="flex gap-3 flex-1 sm:flex-initial sm:ml-auto">
                                            {currentQuestion === totalQuestions - 1 ? (
                                                <Button
                                                    className="flex-1"
                                                    onClick={async () => {
                                                        if (!user?.id || !practiceTestId) {
                                                            showToast('error', 'Unable to save practice test. Please try again.');
                                                            return;
                                                        }

                                                        // Save time for the last question
                                                        const finalTimeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
                                                        const finalQuestionTimeSpent = {
                                                            ...questionTimeSpent,
                                                            [currentQuestion]: (questionTimeSpent[currentQuestion] || 0) + finalTimeSpent
                                                        };

                                                        // Calculate results
                                                        const correctCount = practiceTest.questions.reduce((count, q, idx) => {
                                                            return selectedAnswers[idx] === q.correctAnswer ? count + 1 : count;
                                                        }, 0);

                                                        // Calculate total time spent (sum of all question times)
                                                        const totalTimeSeconds = Object.values(finalQuestionTimeSpent).reduce((sum, time) => sum + time, 0);
                                                        const totalTimeMinutes = Math.ceil(totalTimeSeconds / 60);

                                                        console.log('Question time breakdown:', finalQuestionTimeSpent);
                                                        console.log('Total time spent:', totalTimeSeconds, 'seconds (', totalTimeMinutes, 'minutes)');

                                                        // Prepare detailed question data
                                                        const questionDetails = practiceTest.questions.map((q, idx) => ({
                                                            questionNumber: idx + 1,
                                                            questionText: q.questionText,
                                                            selectedAnswer: selectedAnswers[idx] || 'Not answered',
                                                            correctAnswer: q.correctAnswer,
                                                            isCorrect: selectedAnswers[idx] === q.correctAnswer,
                                                            explanation: q.explanation,
                                                            options: q.options,
                                                            subtopicId: q.subtopicId,
                                                            difficulty: q.difficulty,
                                                            timeSpent: finalQuestionTimeSpent[idx] || 0,
                                                        }));

                                                        try {
                                                            // Save practice attempt to Firestore
                                                            await savePracticeAttempt(user.id, practiceTestId, {
                                                                subject: state?.subject || 'math',
                                                                topicId: state?.topicId || '',
                                                                subtopicIds: state?.subtopicIds || [],
                                                                difficulty: state?.difficulty || 'medium',
                                                                totalQuestions,
                                                                correctAnswers: correctCount,
                                                                wrongAnswers: totalQuestions - correctCount,
                                                                totalTimeSeconds,
                                                                questions: questionDetails,
                                                                studyPlanId: state?.studyPlanId,
                                                                planItemIndex: state?.planItemIndex,
                                                            });

                                                            // Show analysis loading screen
                                                            setIsAnalyzing(true);

                                                            // Call AI analysis API (backend saves feedback to planItems)
                                                            const analysisResult = await analyzePracticeAttempt(user.id, practiceTestId);

                                                            // If part of study plan, mark item as complete and award XP
                                                            let xpAwarded = 0;
                                                            if (state?.studyPlanId && state?.planItemIndex !== undefined) {
                                                                const result = await completePracticeItem(
                                                                    user.id,
                                                                    state.studyPlanId,
                                                                    state.planItemIndex,
                                                                    practiceTestId,
                                                                    correctCount
                                                                );
                                                                xpAwarded = result.xpAwarded;

                                                                // Refresh profile to update XP
                                                                await refreshProfile();

                                                                console.log(`[XP] Awarded ${xpAwarded} XP`);
                                                            }

                                                            // Mark analysis complete
                                                            setAnalysisComplete(true);

                                                            // Navigate to results with AI analysis data
                                                            navigate('/practice/result', {
                                                                state: {
                                                                    testType: 'practice',
                                                                    totalQuestions: totalQuestions,
                                                                    correctAnswers: correctCount,
                                                                    wrongAnswers: totalQuestions - correctCount,
                                                                    timeSpent: totalTimeMinutes,
                                                                    questionDetails: questionDetails,
                                                                    strengths: state?.subtopicIds.map(s => formatTopicName(s)) || [],
                                                                    subject: state?.subject || 'math',
                                                                    // Dynamic data from API
                                                                    scoreImprovement: analysisResult.scoreDifference || 0,
                                                                    updatedScore: analysisResult.updatedScore,
                                                                    aiFeedback: analysisResult.aiFeedback,
                                                                    xpAwarded: xpAwarded,
                                                                }
                                                            });
                                                        } catch (error) {
                                                            console.error('Error saving practice attempt:', error);
                                                            setIsAnalyzing(false);
                                                            setAnalysisComplete(false);
                                                            showToast('error', 'Failed to save practice test. Please try again.');
                                                        }
                                                    }}
                                                >
                                                    Finish Practice
                                                </Button>
                                            ) : (
                                                <Button
                                                    onClick={() => {
                                                        if (currentQuestion < totalQuestions - 1) {
                                                            saveCurrentQuestionTime();
                                                            setCurrentQuestion(currentQuestion + 1);
                                                            setSelectedOption(selectedAnswers[currentQuestion + 1] || null);
                                                        }
                                                    }}
                                                    className="flex-1"
                                                >
                                                    Next Question
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>
                    </div>

                    {/* Empty Spacer for Chatbot on Desktop */}
                    <div className="hidden md:block w-96 flex-shrink-0"></div>
                </div>
            </div>

            {/* Fixed AI Chatbot Box (Desktop Only) - Independent of page layout */}
            <aside className="hidden md:block fixed right-6 bottom-6 w-96 h-[calc(100dvh-120px)] rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-40 overflow-hidden">
                <PracticeChat
                    practiceTestId={practiceTestId || ''}
                    currentQuestionNumber={currentQuestion + 1}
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
                        <MobilePracticeChat
                            practiceTestId={practiceTestId || ''}
                            currentQuestionNumber={currentQuestion + 1}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

