import { ArrowLeft, BookOpen, Brain, CheckCircle, ChevronDown, ChevronUp, Clock, TrendingUp, XCircle } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import 'katex/dist/katex.min.css';
import Button from '../components/ui/Button';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import Progress from '../components/ui/Progress';
import { cn } from '../lib/utils';

export default function TestResultsPage() {
    const location = useLocation();
    const {
        testType = 'practice', // 'practice' or 'mock'
        totalQuestions = 15,
        correctAnswers = 10,
        wrongAnswers = 5,
        timeSpent = 25, // in minutes
        questionDetails = [], // Detailed question data with answers and explanations
        strengths = ['Algebra', 'Reading Comprehension'],
        weaknesses = ['Geometry', 'Grammar'],
        score = 650, // out of 1600 for mock tests
        subject = 'math', // Subject of the test
        scoreImprovement = 20, // Points improved from API
        updatedScore = null, // New predicted score from API
        aiFeedback = null, // AI feedback from API
        xpAwarded = 0, // XP awarded for this attempt
    } = location.state || {};

    const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(new Set());

    const accuracy = Math.round((correctAnswers / totalQuestions) * 100);
    const improvementNeeded = Math.round((wrongAnswers / totalQuestions) * 100);

    // Calculate total time from question details if available
    const totalTimeSeconds = questionDetails.length > 0
        ? questionDetails.reduce((sum: number, q: any) => sum + (q.timeSpent || 0), 0)
        : 0;

    // Format time display
    const formatTime = (seconds: number) => {
        if (seconds < 60) return `${seconds}s`;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
    };

    const toggleQuestion = (questionNumber: number) => {
        setExpandedQuestions(prev => {
            const newSet = new Set(prev);
            if (newSet.has(questionNumber)) {
                newSet.delete(questionNumber);
            } else {
                newSet.add(questionNumber);
            }
            return newSet;
        });
    };

    const improvedAreasCelebration = {
        'Algebra': 'Great job on algebra! Your understanding of equations and problem-solving is improving.',
        'Reading Comprehension': 'Excellent reading skills! You\'re effectively identifying main ideas and details.',
        'Linear Equations': 'Well done! Your grasp of linear equations and solving techniques is solid.',
        'Systems Of Equations': 'Good progress! You\'re mastering the relationships between multiple equations.',
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-950">
            {/* Header */}
            <div className="bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <Link
                        to="/dashboard"
                        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors mb-4"
                    >
                        <ArrowLeft size={20} />
                        <span className="text-sm font-medium">Back to Dashboard</span>
                    </Link>

                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 dark:text-white">
                                Test Results
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400 mt-1">
                                {testType === 'mock' ? 'Full SAT Mock Test' : 'Practice Test'} completed
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Left Column - Score & Stats */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Score Improvement Card */}
                        <Card className={cn(
                            "border-2 bg-gradient-to-br",
                            scoreImprovement >= 0
                                ? "border-secondary-500 dark:border-secondary-400 from-secondary-50 to-green-50 dark:from-secondary-950 dark:to-green-950"
                                : "border-accent-500 dark:border-accent-400 from-accent-50 to-yellow-50 dark:from-accent-950 dark:to-yellow-950"
                        )}>
                            <CardBody className="p-8">
                                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6">
                                    <div className={cn(
                                        "rounded-full p-3 flex-shrink-0",
                                        scoreImprovement >= 0 ? "bg-secondary-500" : "bg-accent-500"
                                    )}>
                                        <TrendingUp className="text-white" size={32} />
                                    </div>
                                    <div className="flex-1 text-center sm:text-left">
                                        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 dark:text-white mb-2">
                                            {scoreImprovement >= 0 ? 'Great Progress!' : 'Keep Practicing!'}
                                        </h2>
                                        <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                                            Your predicted score for <span className="font-semibold text-secondary-600 dark:text-secondary-400">
                                                {subject === 'math' ? 'Math' : 'English'}
                                            </span> {scoreImprovement >= 0 ? 'has increased' : 'has decreased'} by{' '}
                                            <span className={`text-2xl font-bold ${scoreImprovement >= 0 ? 'text-secondary-600 dark:text-secondary-400' : 'text-red-600 dark:text-red-400'}`}>
                                                {scoreImprovement >= 0 ? '+' : ''}{scoreImprovement} points
                                            </span>
                                            {updatedScore && (
                                                <span className="block mt-2 text-sm text-gray-600 dark:text-gray-400">
                                                    New predicted score: <span className="font-semibold text-gray-900 dark:text-white">{updatedScore}</span>
                                                </span>
                                            )}
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="flex items-center justify-between pt-4 border-t border-secondary-200 dark:border-secondary-800">
                                    <div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Test Performance</p>
                                        <p className="text-lg font-semibold text-gray-900 dark:text-white">
                                            {correctAnswers} out of {totalQuestions} correct
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Accuracy</p>
                                        <p className="text-3xl font-bold text-secondary-600 dark:text-secondary-400">
                                            {accuracy}%
                                        </p>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>

                        {/* Performance Overview */}
                        <Card>
                            <CardHeader>
                                <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    <TrendingUp className="text-primary-600 dark:text-primary-400" size={20} />
                                    Performance Overview
                                </h2>
                            </CardHeader>
                            <CardBody>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Correct Answers
                                            </span>
                                            <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                                                {correctAnswers}
                                            </span>
                                        </div>
                                        <Progress value={(correctAnswers / totalQuestions) * 100} color="primary" />
                                    </div>
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Incorrect Answers
                                            </span>
                                            <span className="text-sm font-semibold text-red-600 dark:text-red-400">
                                                {wrongAnswers}
                                            </span>
                                        </div>
                                        <Progress value={(wrongAnswers / totalQuestions) * 100} color="accent" />
                                    </div>
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                            <Clock size={18} />
                                            <span className="text-sm">
                                                Total Time: {totalTimeSeconds > 0 ? formatTime(totalTimeSeconds) : `${timeSpent} min`}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                            <BookOpen size={18} />
                                            <span className="text-sm">{totalQuestions} Questions</span>
                                        </div>
                                        {totalTimeSeconds > 0 && totalQuestions > 0 && (
                                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                                <span className="text-sm">
                                                    Avg: {formatTime(Math.floor(totalTimeSeconds / totalQuestions))}/question
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </CardBody>
                        </Card>

                        {/* Question Details */}
                        {questionDetails.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                        <BookOpen className="text-primary-600 dark:text-primary-400" size={20} />
                                        Question Details
                                    </h2>
                                </CardHeader>
                                <CardBody>
                                    <div className="space-y-3">
                                        {questionDetails.map((question: any) => {
                                            const isExpanded = expandedQuestions.has(question.questionNumber);
                                            return (
                                                <div 
                                                    key={question.questionNumber}
                                                    className={cn(
                                                        "border rounded-lg transition-all",
                                                        question.isCorrect 
                                                            ? "border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/30"
                                                            : "border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30"
                                                    )}
                                                >
                                                    {/* Question Header - Always Visible */}
                                                    <button
                                                        onClick={() => toggleQuestion(question.questionNumber)}
                                                        className="w-full p-4 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                                                    >
                                                        <div className="flex items-center gap-3 flex-1">
                                                            {question.isCorrect ? (
                                                                <CheckCircle className="text-green-600 dark:text-green-400 flex-shrink-0" size={20} />
                                                            ) : (
                                                                <XCircle className="text-red-600 dark:text-red-400 flex-shrink-0" size={20} />
                                                            )}
                                                            <div className="flex-1 text-left">
                                                                <div className="flex items-center gap-2 flex-wrap">
                                                                    <span className="font-semibold text-gray-900 dark:text-white">
                                                                        Question {question.questionNumber}
                                                                    </span>
                                                                    <span className={cn(
                                                                        "text-xs px-2 py-0.5 rounded-full font-medium",
                                                                        question.isCorrect 
                                                                            ? "bg-green-200 text-green-800 dark:bg-green-900 dark:text-green-200"
                                                                            : "bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-200"
                                                                    )}>
                                                                        {question.isCorrect ? 'Correct' : 'Incorrect'}
                                                                    </span>
                                                                    <span className="text-xs text-gray-600 dark:text-gray-400">
                                                                        <Clock className="inline w-3 h-3 mr-1" />
                                                                        {formatTime(question.timeSpent)}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        {isExpanded ? (
                                                            <ChevronUp className="text-gray-600 dark:text-gray-400 flex-shrink-0" size={20} />
                                                        ) : (
                                                            <ChevronDown className="text-gray-600 dark:text-gray-400 flex-shrink-0" size={20} />
                                                        )}
                                                    </button>

                                                    {/* Expanded Content */}
                                                    {isExpanded && (
                                                        <div className="px-4 pb-4 space-y-4">
                                                            {/* Question Text */}
                                                            <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                                                                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Question:</p>
                                                                <div className="text-gray-900 dark:text-white">
                                                                    <ReactMarkdown
                                                                        remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                                                        rehypePlugins={[rehypeKatex]}
                                                                    >
                                                                        {question.questionText}
                                                                    </ReactMarkdown>
                                                                </div>
                                                            </div>

                                                            {/* Your Answer */}
                                                            <div>
                                                                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Answer:</p>
                                                                <div className={cn(
                                                                    "p-3 rounded-lg",
                                                                    question.isCorrect
                                                                        ? "bg-green-100 dark:bg-green-900/50"
                                                                        : "bg-red-100 dark:bg-red-900/50"
                                                                )}>
                                                                    <div className="font-semibold text-gray-900 dark:text-white">
                                                                        {question.selectedAnswer}
                                                                        {question.options.find((o: any) => o.label === question.selectedAnswer) && (
                                                                            <>
                                                                                {'. '}
                                                                                <ReactMarkdown
                                                                                    remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                                                                    rehypePlugins={[rehypeKatex]}
                                                                                    components={{
                                                                                        p: ({ children }) => <span>{children}</span>
                                                                                    }}
                                                                                >
                                                                                    {question.options.find((o: any) => o.label === question.selectedAnswer)?.text || ''}
                                                                                </ReactMarkdown>
                                                                            </>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Correct Answer (if incorrect) */}
                                                            {!question.isCorrect && (
                                                                <div>
                                                                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Correct Answer:</p>
                                                                    <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/50">
                                                                        <div className="font-semibold text-gray-900 dark:text-white">
                                                                            {question.correctAnswer}
                                                                            {question.options.find((o: any) => o.label === question.correctAnswer) && (
                                                                                <>
                                                                                    {'. '}
                                                                                    <ReactMarkdown
                                                                                        remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                                                                        rehypePlugins={[rehypeKatex]}
                                                                                        components={{
                                                                                            p: ({ children }) => <span>{children}</span>
                                                                                        }}
                                                                                    >
                                                                                        {question.options.find((o: any) => o.label === question.correctAnswer)?.text || ''}
                                                                                    </ReactMarkdown>
                                                                                </>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}

                                                            {/* Explanation */}
                                                            <div>
                                                                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Explanation:</p>
                                                                <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                                                                    <div className="text-sm text-gray-700 dark:text-gray-300">
                                                                        <ReactMarkdown
                                                                            remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                                                            rehypePlugins={[rehypeKatex]}
                                                                        >
                                                                            {question.explanation}
                                                                        </ReactMarkdown>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Time Spent */}
                                                            <div className="flex items-center gap-2 pt-2 text-sm text-gray-600 dark:text-gray-400">
                                                                <Clock size={16} />
                                                                <span>Time spent: {formatTime(question.timeSpent)}</span>
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </CardBody>
                            </Card>
                        )}

                        {/* Improved Areas */}
                        {strengths.length > 0 && (
                            <Card>
                                <CardHeader>
                                    <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                        <CheckCircle className="text-green-600 dark:text-green-400" size={20} />
                                        Improved Areas
                                    </h2>
                                </CardHeader>
                                <CardBody>
                                    <div className="space-y-3">
                                        {strengths.map((strength, index) => (
                                            <div key={index} className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                                                <CheckCircle className="text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" size={20} />
                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                                        {strength}
                                                    </h3>
                                                    {improvedAreasCelebration[strength as keyof typeof improvedAreasCelebration] && (
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                                            {improvedAreasCelebration[strength as keyof typeof improvedAreasCelebration]}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardBody>
                            </Card>
                        )}
                    </div>

                    {/* Right Column - AI Recommendation */}
                    <div className="space-y-6">
                        {/* AI Recommendation */}
                        <Card>
                            <CardHeader>
                                <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    <Brain className="text-primary-600 dark:text-primary-400" size={20} />
                                    AI Recommendation
                                </h2>
                            </CardHeader>
                            <CardBody>
                                <div className="space-y-4">
                                    <div className="p-4 bg-primary-50 dark:bg-primary-950 rounded-lg border border-primary-200 dark:border-primary-800">
                                        {aiFeedback ? (
                                            <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                                <ReactMarkdown
                                                    remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                                    rehypePlugins={[rehypeKatex]}
                                                >
                                                    {aiFeedback}
                                                </ReactMarkdown>
                                            </div>
                                        ) : (
                                            <>
                                                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                                    Based on your performance with {accuracy}% accuracy, you've shown solid understanding of the core concepts. 
                                                    {totalTimeSeconds > 0 && totalQuestions > 0 && (
                                                        <> Your time management was effective, averaging {formatTime(Math.floor(totalTimeSeconds / totalQuestions))} per question.</>
                                                    )}
                                                </p>
                                                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mt-3">
                                                    To further improve, I recommend reviewing the explanations for questions you missed and practice similar problems. 
                                                    Focus on understanding the concepts rather than memorizing solutions. 
                                                    Keep up the momentum by practicing regularly!
                                                </p>
                                            </>
                                        )}
                                    </div>
                                    
                                    {xpAwarded > 0 && (
                                        <div className="p-3 bg-accent-50 dark:bg-accent-950 rounded-lg border border-accent-200 dark:border-accent-800 text-center">
                                            <p className="text-sm font-semibold text-accent-700 dark:text-accent-300">
                                                🎉 You earned {xpAwarded} XP!
                                            </p>
                                        </div>
                                    )}
                                    
                                    <Link to="/dashboard">
                                        <Button className="w-full" size="lg">
                                            Back to Dashboard
                                        </Button>
                                    </Link>
                                </div>
                            </CardBody>
                        </Card>

                        {/* Achievement */}
                        <Card className="bg-secondary-50 dark:bg-secondary-950 border-secondary-200 dark:border-secondary-800">
                            <CardBody className="text-center">
                                <div className="bg-secondary-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                                    <CheckCircle className="text-white" size={32} />
                                </div>
                                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                    Great Effort!
                                </h3>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    You scored {accuracy}% on this practice test.
                                </p>
                            </CardBody>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}

