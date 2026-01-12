import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import 'katex/dist/katex.min.css';
import { ArrowLeft, Calculator as CalculatorIcon, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import Calculator from '../components/Calculator';
import MobileCalculator from '../components/MobileCalculator';
import SequentialLoadingMessages from '../components/SequentialLoadingMessages';
import Button from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import CircularProgress from '../components/ui/CircularProgress';
import Progress from '../components/ui/Progress';
import { useToast } from '../components/ui/Toast';
import { useAuth } from '../contexts/AuthContext';
import { MockTestQuestion, StartMockTestResponse, submitMockTest } from '../lib/assessments';
import { db } from '../lib/firebase';

interface MockTestAttemptState {
    subject: 'math' | 'english';
    studyPlanId?: string;
    mockTestData?: StartMockTestResponse; // Data passed from instructions page
    isResuming?: boolean; // True if resuming from existing attempt
}

/**
 * Format question text for proper markdown rendering
 * - Converts \n to actual newlines
 * - Converts ||column|| syntax to | column | for proper table rendering
 */
function formatQuestionText(text: string): string {
    return text
        .replace(/\\n/g, '\n')           // Convert escaped newlines
        .replace(/\|\|/g, '|');          // Convert || to | for markdown tables
}

export default function MockTestAttemptPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { module } = useParams<{ module: string }>();
    const { showToast } = useToast();
    const { user } = useAuth();
    const state = location.state as MockTestAttemptState | undefined;

    // API and Loading States
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const [mockTestId, setMockTestId] = useState<string>('');
    const [attemptId, setAttemptId] = useState<string>('');
    const [allQuestions, setAllQuestions] = useState<{
        module1: MockTestQuestion[];
        module2: MockTestQuestion[];
    } | null>(null);

    // Test State
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
    const [remainingTime, setRemainingTime] = useState(2100); // 35 minutes in seconds
    const [isMobileCalculatorOpen, setIsMobileCalculatorOpen] = useState(false);

    // Refs for latest values in Firestore save closure
    const currentQuestionRef = useRef(currentQuestion);
    const remainingTimeRef = useRef(remainingTime);
    const selectedAnswersRef = useRef(selectedAnswers);

    // Update refs when values change
    useEffect(() => {
        currentQuestionRef.current = currentQuestion;
    }, [currentQuestion]);

    useEffect(() => {
        remainingTimeRef.current = remainingTime;
    }, [remainingTime]);

    useEffect(() => {
        selectedAnswersRef.current = selectedAnswers;
    }, [selectedAnswers]);

    const subject = state?.subject || 'math';
    const moduleNumber = module === 'module-2' ? 2 : 1;

    // Get current module questions
    const questions = allQuestions
        ? (moduleNumber === 1 ? allQuestions.module1 : allQuestions.module2)
        : [];
    const totalQuestions = 22;

    // Load mock test from API or use passed data, and restore saved state from Firestore
    useEffect(() => {
        const loadMockTest = async () => {
            if (!user?.id) {
                showToast('error', 'Please log in to take the mock test');
                navigate('/login');
                return;
            }

            try {
                setIsLoading(true);
                setApiError(null);

                // Check if data was passed from instructions page
                if (!state?.mockTestData) {
                    showToast('error', 'Mock test data not found. Please start from instructions page.');
                    navigate('/mock-test/instructions', {
                        state: { subject },
                    });
                    return;
                }

                const response = state.mockTestData;

                // Use mockTestId as attemptId (one attempt per mock test)
                const testId = response.mockTestId;
                setMockTestId(testId);
                setAttemptId(testId);

                // Store all questions
                setAllQuestions({
                    module1: response.module1.questions,
                    module2: response.module2.questions,
                });

                // If on Module 2 and data is already loaded, check Firestore quickly for module status
                if (moduleNumber === 2 && state.mockTestData) {
                    // Check if Module 2 has been started in Firestore
                    const attemptRef = doc(db, 'users', user.id, 'mock_test_attempts', testId);
                    const attemptDoc = await getDoc(attemptRef);

                    if (attemptDoc.exists()) {
                        const attemptData = attemptDoc.data();
                        const module2Data = attemptData.module2;

                        // Check if Module 2 has been started (has any saved progress)
                        // Don't just check currentModule === 2, as we set that when Module 1 completes
                        const module2Started = module2Data.timeUsed > 0 ||
                            Object.keys(module2Data.answers || {}).length > 0;

                        if (module2Started) {
                            // Module 2 was started, restore from localStorage with Firestore fallback
                            const questionStorageKey = `mock-test-question-${testId}-module-2`;
                            const timeStorageKey = `mock-test-time-${testId}-module-2`;

                            const savedQuestion = localStorage.getItem(questionStorageKey);
                            const savedTime = localStorage.getItem(timeStorageKey);

                            const questionNum = savedQuestion ? parseInt(savedQuestion) : null;
                            if (questionNum !== null && questionNum >= 0 && questionNum < 22) {
                                setCurrentQuestion(questionNum);
                                console.log(`[MockTest] Module 2 - Question restored from localStorage: Q${questionNum + 1}`);
                            } else {
                                setCurrentQuestion(attemptData.currentModule === 2 ? attemptData.currentQuestion : 0);
                                console.log(`[MockTest] Module 2 - Question restored from Firestore`);
                            }

                            const time = savedTime ? parseInt(savedTime) : null;
                            if (time !== null && time > 0 && time <= 2100) {
                                setRemainingTime(time);
                                console.log(`[MockTest] Module 2 - Timer restored from localStorage: ${time}s`);
                            } else {
                                setRemainingTime(module2Data.remainingTime);
                                console.log(`[MockTest] Module 2 - Timer restored from Firestore: ${module2Data.remainingTime}s`);
                            }

                            // Restore answers
                            const answersMap: { [key: number]: string } = {};
                            if (module2Data.answers) {
                                Object.entries(module2Data.answers).forEach(([key, value]) => {
                                    if (value !== null && value !== undefined) {
                                        answersMap[parseInt(key)] = value as string;
                                    }
                                });
                            }
                            setSelectedAnswers(answersMap);
                        } else {
                            // Module 2 not started yet - fresh start
                            console.log(`[MockTest] Module 2 - Starting fresh (Q23, 35:00)`);
                            setCurrentQuestion(0);
                            setRemainingTime(2100);
                            setSelectedAnswers({});

                            // Clear any stale localStorage for Module 2
                            localStorage.removeItem(`mock-test-question-${testId}-module-2`);
                            localStorage.removeItem(`mock-test-time-${testId}-module-2`);
                        }
                    } else {
                        // No attempt document, start fresh
                        console.log(`[MockTest] Module 2 - No attempt found, starting fresh`);
                        setCurrentQuestion(0);
                        setRemainingTime(2100);
                        setSelectedAnswers({});
                    }

                    setIsLoading(false);
                    return;
                }

                // Check if attempt document exists in Firestore (for Module 1 or first load)
                const attemptRef = doc(db, 'users', user.id, 'mock_test_attempts', testId);
                const attemptDoc = await getDoc(attemptRef);

                if (attemptDoc.exists()) {
                    // Attempt exists - restore saved state
                    const attemptData = attemptDoc.data();

                    // Check if test is already completed
                    if (attemptData.status === 'completed') {
                        showToast('info', 'This mock test has already been completed.');
                        navigate('/dashboard');
                        return;
                    }

                    // Navigate to the correct module if user is on wrong module
                    if (attemptData.currentModule !== moduleNumber) {
                        showToast('info', 'Resuming from where you left off...');
                        navigate(`/mock-test/attempt/module-${attemptData.currentModule}`, {
                            state,
                            replace: true,
                        });
                        return;
                    }

                    // Restore state for current module
                    const currentModuleData = moduleNumber === 1 ? attemptData.module1 : attemptData.module2;

                    // Try to get current question from localStorage first, fallback to Firestore
                    const questionStorageKey = `mock-test-question-${testId}-module-${moduleNumber}`;
                    const savedQuestion = localStorage.getItem(questionStorageKey);
                    const questionFromStorage = savedQuestion ? parseInt(savedQuestion) : null;

                    if (questionFromStorage !== null && questionFromStorage >= 0 && questionFromStorage < 22) {
                        setCurrentQuestion(questionFromStorage);
                        console.log(`[MockTest] Question restored from localStorage: Q${questionFromStorage + 1}`);
                    } else {
                        setCurrentQuestion(attemptData.currentQuestion);
                        console.log(`[MockTest] Question restored from Firestore: Q${attemptData.currentQuestion + 1}`);
                    }

                    // Try to get time from localStorage first (more accurate), fallback to Firestore
                    const timeStorageKey = `mock-test-time-${testId}-module-${moduleNumber}`;
                    const savedTime = localStorage.getItem(timeStorageKey);
                    const timeFromStorage = savedTime ? parseInt(savedTime) : null;

                    if (timeFromStorage !== null && timeFromStorage > 0 && timeFromStorage <= 2100) {
                        setRemainingTime(timeFromStorage);
                        console.log(`[MockTest] Timer restored from localStorage: ${timeFromStorage}s`);
                    } else {
                        setRemainingTime(currentModuleData.remainingTime);
                        console.log(`[MockTest] Timer restored from Firestore: ${currentModuleData.remainingTime}s`);
                    }

                    // Restore answers
                    const answersMap: { [key: number]: string } = {};
                    if (currentModuleData.answers) {
                        Object.entries(currentModuleData.answers).forEach(([key, value]) => {
                            if (value !== null && value !== undefined) {
                                answersMap[parseInt(key)] = value as string;
                            }
                        });
                    }
                    setSelectedAnswers(answersMap);
                    // Use the restored current question (might be from localStorage)
                    const restoredQuestion = questionFromStorage !== null && questionFromStorage >= 0 && questionFromStorage < 22
                        ? questionFromStorage
                        : attemptData.currentQuestion;
                    setSelectedOption(answersMap[restoredQuestion] || null);
                } else {
                    // No existing attempt - create new one (only for Module 1)
                    if (moduleNumber === 1) {
                        // Clear any old localStorage data
                        localStorage.removeItem(`mock-test-time-${testId}-module-1`);
                        localStorage.removeItem(`mock-test-time-${testId}-module-2`);
                        localStorage.removeItem(`mock-test-question-${testId}-module-1`);
                        localStorage.removeItem(`mock-test-question-${testId}-module-2`);

                        await setDoc(attemptRef, {
                            attemptId: testId,
                            userId: user.id,
                            mockTestId: testId,
                            subject,
                            status: 'in_progress',
                            currentModule: 1,
                            currentQuestion: 0,
                            createdAt: serverTimestamp(),
                            updatedAt: serverTimestamp(),
                            module1: {
                                remainingTime: 2100,
                                timeUsed: 0,
                                answers: {},
                                questionTimings: {},
                                completed: false,
                                completedAt: null,
                            },
                            module2: {
                                remainingTime: 2100,
                                timeUsed: 0,
                                answers: {},
                                questionTimings: {},
                                completed: false,
                                completedAt: null,
                            },
                            results: null,
                        });
                    } else {
                        // If on Module 2 but no attempt exists, redirect to Module 1
                        showToast('error', 'Please complete Module 1 first.');
                        navigate('/mock-test/attempt/module-1', {
                            state,
                            replace: true,
                        });
                        return;
                    }
                }

                setIsLoading(false);
            } catch (error) {
                console.error('Error loading mock test:', error);
                setApiError(error instanceof Error ? error.message : 'Failed to load mock test');
                setIsLoading(false);
                showToast('error', 'Failed to load mock test. Please try again.');
            }
        };

        loadMockTest();
    }, [user?.id, subject, moduleNumber, state?.mockTestData]); // Only run on mount or module change

    // Update selected option when question changes (to show saved answers)
    useEffect(() => {
        setSelectedOption(selectedAnswers[currentQuestion] || null);
    }, [currentQuestion, selectedAnswers]);

    // Save timer to localStorage every second
    useEffect(() => {
        if (!attemptId || isLoading) return;

        const storageKey = `mock-test-time-${attemptId}-module-${moduleNumber}`;
        localStorage.setItem(storageKey, remainingTime.toString());
    }, [remainingTime, attemptId, moduleNumber, isLoading]);

    // Save current question to localStorage whenever it changes
    useEffect(() => {
        if (!attemptId || isLoading) return;

        const storageKey = `mock-test-question-${attemptId}-module-${moduleNumber}`;
        localStorage.setItem(storageKey, currentQuestion.toString());
    }, [currentQuestion, attemptId, moduleNumber, isLoading]);

    // Save progress to Firestore periodically (every 5 seconds)
    useEffect(() => {
        if (!user?.id || !attemptId || isLoading) return;

        let lastSaveTime = Date.now();

        const saveProgress = async () => {
            try {
                // Use refs to get the most current values
                const currentTime = remainingTimeRef.current;
                const currentQ = currentQuestionRef.current;
                const currentAnswers = selectedAnswersRef.current;
                const timeUsed = 2100 - currentTime;

                await updateDoc(
                    doc(db, 'users', user.id, 'mock_test_attempts', attemptId),
                    {
                        currentModule: moduleNumber,
                        currentQuestion: currentQ,
                        [`module${moduleNumber}.remainingTime`]: currentTime,
                        [`module${moduleNumber}.timeUsed`]: timeUsed,
                        [`module${moduleNumber}.answers`]: currentAnswers,
                        updatedAt: serverTimestamp(),
                    }
                );

                lastSaveTime = Date.now();
                console.log(`[MockTest] Progress saved to Firestore (Module ${moduleNumber}, Q${currentQ + 1}, Time: ${Math.floor(timeUsed)}s)`);
            } catch (error) {
                console.error('Error saving progress:', error);
            }
        };

        // Save every 5 seconds
        const interval = setInterval(() => {
            saveProgress();
        }, 5000);

        // Also save when unmounting
        return () => {
            clearInterval(interval);
            // Only save if it's been more than 2 seconds since last save
            if (Date.now() - lastSaveTime > 2000) {
                saveProgress();
            }
        };
    }, [user?.id, attemptId, moduleNumber, isLoading]); // Fixed dependencies

    // Timer countdown
    useEffect(() => {
        if (remainingTime <= 0) {
            handleFinishModule();
            return;
        }

        const timer = setInterval(() => {
            setRemainingTime((prevTime) => {
                if (prevTime <= 1) {
                    clearInterval(timer);
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [remainingTime]);

    // Auto-submit when timer reaches 0
    useEffect(() => {
        if (remainingTime === 0) {
            showToast('warning', 'Time is up! Module submitted automatically.');
            handleFinishModule();
        }
    }, [remainingTime]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleFinishModule = async () => {
        if (!user?.id || !attemptId || !mockTestId) {
            showToast('error', 'Session data missing. Please restart the test.');
            return;
        }

        try {
            // Save final module state to Firestore
            const timeUsed = 2100 - remainingTime;

            if (moduleNumber === 1) {
                // Update Firestore - mark Module 1 complete and move to Module 2
                await updateDoc(
                    doc(db, 'users', user.id, 'mock_test_attempts', attemptId),
                    {
                        currentModule: 2, // Move to Module 2
                        currentQuestion: 0, // Start at first question of Module 2
                        [`module1.remainingTime`]: remainingTime,
                        [`module1.timeUsed`]: timeUsed,
                        [`module1.answers`]: selectedAnswers,
                        [`module1.completed`]: true,
                        [`module1.completedAt`]: serverTimestamp(),
                        updatedAt: serverTimestamp(),
                    }
                );

                // Clear localStorage for Module 1
                localStorage.removeItem(`mock-test-time-${attemptId}-module-1`);
                localStorage.removeItem(`mock-test-question-${attemptId}-module-1`);

                // Go to Module 2 instructions page
                navigate('/mock-test/module-2-instructions', {
                    state: {
                        subject,
                        studyPlanId: state?.studyPlanId,
                        mockTestData: state?.mockTestData || {
                            success: true,
                            mockTestId,
                            subject,
                            totalQuestions: 44,
                            totalModules: 2,
                            timePerModule: 2100,
                            totalTime: 4200,
                            module1: {
                                moduleNumber: 1,
                                totalQuestions: 22,
                                timeLimit: 2100,
                                questions: allQuestions?.module1 || [],
                            },
                            module2: {
                                moduleNumber: 2,
                                totalQuestions: 22,
                                timeLimit: 2100,
                                questions: allQuestions?.module2 || [],
                            },
                        },
                    },
                });
            } else {
                // Module 2 completion
                await updateDoc(
                    doc(db, 'users', user.id, 'mock_test_attempts', attemptId),
                    {
                        currentModule: 2,
                        currentQuestion: totalQuestions - 1,
                        [`module2.remainingTime`]: remainingTime,
                        [`module2.timeUsed`]: timeUsed,
                        [`module2.answers`]: selectedAnswers,
                        [`module2.completed`]: true,
                        [`module2.completedAt`]: serverTimestamp(),
                        status: 'completed',
                        completedAt: serverTimestamp(),
                        updatedAt: serverTimestamp(),
                    }
                );

                // Clear localStorage for Module 2
                localStorage.removeItem(`mock-test-time-${attemptId}-module-2`);
                localStorage.removeItem(`mock-test-question-${attemptId}-module-2`);

                // Show submitting loading screen
                setIsSubmitting(true);

                // Fetch results from API
                console.log('Submitting mock test with userId:', user.id, 'mockTestId:', mockTestId);
                const results = await submitMockTest(user.id, mockTestId);

                console.log('Submit mock test response:', results);
                console.log('Response success:', results.success);
                console.log('Response questionDetails length:', results.questionDetails?.length);

                if (!results.success) {
                    setIsSubmitting(false);
                    console.error('API returned success=false, error:', results.error);
                    throw new Error(results.error || 'Failed to submit mock test');
                }

                // Navigate to results page with data (questionDetails is optional)
                console.log('Navigating to results page with data');
                navigate('/mock-test/result', {
                    state: results,
                });
            }
        } catch (error) {
            console.error('Error finishing module:', error);
            setIsSubmitting(false);
            showToast('error', 'Failed to submit module. Please try again.');
        }
    };

    const question = questions[currentQuestion];

    // Calculate overall question number and progress (1-44 instead of 1-22)
    const overallQuestionNumber = (moduleNumber - 1) * 22 + currentQuestion + 1; // 1-22 for module 1, 23-44 for module 2
    const totalOverallQuestions = 44;
    const progress = (overallQuestionNumber / totalOverallQuestions) * 100;

    // Loading state
    if (isLoading) {
        const messages = state?.isResuming
            ? ['Resuming mock test...']
            : ['Loading mock test...'];

        return (
            <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
                <div className="max-w-md w-full px-4">
                    <SequentialLoadingMessages isLoading={isLoading} messages={messages} />
                </div>
            </div>
        );
    }

    // Submitting state
    if (isSubmitting) {
        const submittingMessages = [
            'Submitting your attempt...',
            'Analyzing your performance...',
            'Calculating your score...',
            'Evaluating each question...',
            'Generating detailed feedback...',
            'Identifying your strengths...',
            'Finding areas for improvement...',
            'Comparing with other test-takers...',
            'Preparing your results...',
            'Almost ready...',
        ];

        return (
            <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
                <div className="max-w-md w-full px-4">
                    <SequentialLoadingMessages isLoading={isSubmitting} messages={submittingMessages} />
                </div>
            </div>
        );
    }

    // Error state
    if (apiError || !question) {
        return (
            <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
                <div className="max-w-md w-full px-4">
                    <Card>
                        <CardBody className="text-center p-8">
                            <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-4">
                                Error Loading Test
                            </h2>
                            <p className="text-gray-700 dark:text-gray-300 mb-6">
                                {apiError || 'Failed to load test questions'}
                            </p>
                            <Link to="/dashboard">
                                <Button>Back to Dashboard</Button>
                            </Link>
                        </CardBody>
                    </Card>
                </div>
            </div>
        );
    }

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
                            {subject === 'math' ? 'Math' : 'English'} - Module {moduleNumber}
                        </h1>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                            Module {moduleNumber} of 2
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">
                <div className="flex gap-6 justify-center">
                    {/* Quiz Content */}
                    <div className="w-full max-w-4xl">
                        {/* Circular Timer Progress - Mobile Only */}
                        <div className="md:hidden flex flex-col items-center mb-6">
                            <div className="relative">
                                <CircularProgress
                                    value={remainingTime}
                                    max={2100}
                                    size={100}
                                    strokeWidth={10}
                                    showLabel={false}
                                    color={
                                        remainingTime <= 600
                                            ? 'red'
                                            : remainingTime <= 1200
                                                ? 'orange'
                                                : 'green'
                                    }
                                />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className={`text-xl font-bold ${remainingTime <= 600
                                        ? 'text-red-600 dark:text-red-400'
                                        : remainingTime <= 1200
                                            ? 'text-orange-600 dark:text-orange-400'
                                            : 'text-green-600 dark:text-green-400'
                                        }`}>
                                        {formatTime(remainingTime)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-6">
                            <Progress value={progress} className="h-2" />
                            <div className="flex items-center justify-between mt-2 text-xs text-gray-600 dark:text-gray-400">
                                <span>Question {overallQuestionNumber} of {totalOverallQuestions}</span>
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
                                        <div className="flex items-start gap-2 mb-2">
                                            <span className="text-sm font-semibold text-primary-600 dark:text-primary-400 px-2 py-1 bg-primary-50 dark:bg-primary-950 rounded">
                                                Q{overallQuestionNumber}
                                            </span>
                                            {question.questionType === 'spr' && (
                                                <span className="text-xs font-medium text-orange-600 dark:text-orange-400 px-2 py-1 bg-orange-50 dark:bg-orange-950 rounded">
                                                    Student Response
                                                </span>
                                            )}
                                        </div>
                                        <div className="text-base sm:text-lg md:text-xl font-medium text-gray-900 dark:text-white mb-4 sm:mb-6 prose dark:prose-invert max-w-none">
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                                rehypePlugins={[rehypeKatex]}
                                            >
                                                {formatQuestionText(question.questionText)}
                                            </ReactMarkdown>
                                        </div>

                                        {/* MCQ Options */}
                                        {question.questionType === 'mcq' && question.options && (
                                            <div className="space-y-3">
                                                {Object.entries(question.options).map(([label, text]) => (
                                                    <button
                                                        key={label}
                                                        onClick={async () => {
                                                            setSelectedOption(label);
                                                            const newAnswers = { ...selectedAnswers, [currentQuestion]: label };
                                                            setSelectedAnswers(newAnswers);

                                                            // Save answer to Firestore immediately
                                                            if (user?.id && attemptId) {
                                                                try {
                                                                    await updateDoc(
                                                                        doc(db, 'users', user.id, 'mock_test_attempts', attemptId),
                                                                        {
                                                                            [`module${moduleNumber}.answers.${currentQuestion}`]: label,
                                                                            updatedAt: serverTimestamp(),
                                                                        }
                                                                    );
                                                                } catch (error) {
                                                                    console.error('Error saving answer:', error);
                                                                }
                                                            }
                                                        }}
                                                        className={`w-full text-left p-3 sm:p-4 rounded-lg border-2 transition-colors text-sm sm:text-base ${selectedOption === label
                                                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-950'
                                                            : 'border-gray-200 dark:border-gray-700 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950'
                                                            }`}
                                                    >
                                                        <span className="font-medium text-gray-900 dark:text-white">
                                                            <ReactMarkdown
                                                                remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                                                rehypePlugins={[rehypeKatex]}
                                                            >
                                                                {`${label}. ${text}`}
                                                            </ReactMarkdown>
                                                        </span>
                                                    </button>
                                                ))}
                                            </div>
                                        )}

                                        {/* SPR Input */}
                                        {question.questionType === 'spr' && (
                                            <div className="flex justify-end">
                                                <input
                                                    type="text"
                                                    value={selectedOption || ''}
                                                    onChange={(e) => {
                                                        setSelectedOption(e.target.value);
                                                    }}
                                                    onBlur={async (e) => {
                                                        const answer = e.target.value;
                                                        const newAnswers = { ...selectedAnswers, [currentQuestion]: answer };
                                                        setSelectedAnswers(newAnswers);

                                                        // Save answer to Firestore
                                                        if (user?.id && attemptId) {
                                                            try {
                                                                await updateDoc(
                                                                    doc(db, 'users', user.id, 'mock_test_attempts', attemptId),
                                                                    {
                                                                        [`module${moduleNumber}.answers.${currentQuestion}`]: answer,
                                                                        updatedAt: serverTimestamp(),
                                                                    }
                                                                );
                                                            } catch (error) {
                                                                console.error('Error saving answer:', error);
                                                            }
                                                        }
                                                    }}
                                                    placeholder="Enter your answer"
                                                    className="w-full md:w-64 px-4 py-3 text-lg font-semibold text-center bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 dark:text-white"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    {/* Navigation Buttons */}
                                    <div className="flex flex-col sm:flex-row justify-between gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                                        <Button
                                            variant="ghost"
                                            disabled={currentQuestion === 0}
                                            onClick={() => {
                                                if (currentQuestion > 0) {
                                                    setCurrentQuestion(currentQuestion - 1);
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
                                                    onClick={handleFinishModule}
                                                >
                                                    {moduleNumber === 1 ? 'Finish Module 1' : 'Finish Test'}
                                                </Button>
                                            ) : (
                                                <Button
                                                    onClick={() => {
                                                        if (currentQuestion < totalQuestions - 1) {
                                                            setCurrentQuestion(currentQuestion + 1);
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

                    {/* Empty Spacer for Calculator on Desktop */}
                    <div className="hidden md:block w-96 flex-shrink-0"></div>
                </div>
            </div>

            {/* Desktop Right Section - Timer and Calculator */}
            <div className="hidden md:block">
                {/* Circular Timer Progress - Desktop Only (Top Right) */}
                <div className="fixed right-6 top-28 z-40">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-6 flex items-center justify-center">
                        <div className="relative">
                            <CircularProgress
                                value={remainingTime}
                                max={2100}
                                size={100}
                                strokeWidth={10}
                                showLabel={false}
                                color={
                                    remainingTime <= 600
                                        ? 'red'
                                        : remainingTime <= 1200
                                            ? 'orange'
                                            : 'green'
                                }
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className={`text-xl font-bold ${remainingTime <= 600
                                    ? 'text-red-600 dark:text-red-400'
                                    : remainingTime <= 1200
                                        ? 'text-orange-600 dark:text-orange-400'
                                        : 'text-green-600 dark:text-green-400'
                                    }`}>
                                    {formatTime(remainingTime)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Fixed Calculator Box (Desktop Only) */}
                <aside className="fixed right-6 bottom-6 w-96 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-40 overflow-hidden">
                    <Calculator />
                </aside>
            </div>

            {/* Mobile - Floating Calculator Button */}
            {!isMobileCalculatorOpen && (
                <button
                    onClick={() => setIsMobileCalculatorOpen(true)}
                    className="md:hidden fixed bottom-4 right-4 flex items-center gap-2 px-4 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-lg transition-colors z-40"
                >
                    <CalculatorIcon size={20} />
                    <span className="font-medium">Calculator</span>
                </button>
            )}

            {/* Mobile - Full Screen Calculator Modal */}
            {isMobileCalculatorOpen && (
                <div className="md:hidden fixed inset-0 z-50 bg-white dark:bg-gray-950 flex flex-col">
                    {/* Mobile Calculator Header */}
                    <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
                        <div className="flex items-center gap-2">
                            <CalculatorIcon className="text-primary-600 dark:text-primary-400" size={20} />
                            <span className="font-semibold text-gray-900 dark:text-white">Calculator</span>
                        </div>
                        <button
                            onClick={() => setIsMobileCalculatorOpen(false)}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                        >
                            <X size={20} className="text-gray-600 dark:text-gray-400" />
                        </button>
                    </div>

                    {/* Mobile Calculator Content */}
                    <div className="flex-1 overflow-hidden">
                        <MobileCalculator />
                    </div>
                </div>
            )}
        </div>
    );
}
