import 'katex/dist/katex.min.css';
import { AlertCircle, ArrowLeft, BookOpen, Brain, CheckCircle, ChevronDown, ChevronUp, Clock, TrendingUp, XCircle, Zap } from 'lucide-react';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Link, useLocation } from 'react-router-dom';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import Button from '../components/ui/Button';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import Progress from '../components/ui/Progress';
import { cn } from '../lib/utils';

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

export default function MockResultsPage() {
  const location = useLocation();
  const stateData = location.state || {};

  // Debug: Log what we received
  console.log('MockResultsPage - Received state data:', stateData);
  console.log('MockResultsPage - success:', stateData.success);
  console.log('MockResultsPage - questionDetails:', stateData.questionDetails);
  console.log('MockResultsPage - error:', stateData.error);

  // Validate that we have the required data from API
  // questionDetails is optional - we can show results with summary data
  const hasValidData = stateData.success &&
    stateData.totalQuestions !== undefined &&
    stateData.correctAnswers !== undefined;

  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(new Set());

  // If no valid data, show error state
  if (!hasValidData) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <Card>
            <CardBody className="text-center p-8">
              <div className="bg-red-100 dark:bg-red-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="text-red-600 dark:text-red-400" size={32} />
              </div>
              <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-4">
                No Results Data Available
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                The mock test results could not be loaded. This may be because:
              </p>
              <ul className="text-left text-sm text-gray-600 dark:text-gray-400 mb-6 space-y-2">
                <li>• The API did not return valid results data</li>
                <li>• You navigated directly to this page without completing a test</li>
                <li>• There was an error processing your test results</li>
              </ul>
              {stateData.error && (
                <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                  <p className="text-sm text-red-600 dark:text-red-400 font-mono">
                    Error: {stateData.error}
                  </p>
                </div>
              )}
              <details className="mb-6 text-left">
                <summary className="text-sm text-gray-500 dark:text-gray-400 cursor-pointer mb-2">
                  Debug Information
                </summary>
                <pre className="text-xs bg-gray-100 dark:bg-gray-900 p-3 rounded overflow-auto max-h-40">
                  {JSON.stringify(stateData, null, 2)}
                </pre>
              </details>
              <Link to="/dashboard">
                <Button className="w-full">Back to Dashboard</Button>
              </Link>
            </CardBody>
          </Card>
        </div>
      </div>
    );
  }

  // Extract data from API response (no fallbacks)
  const subject = stateData.subject;
  const totalQuestions = stateData.totalQuestions;
  const correctAnswers = stateData.correctAnswers;
  const predictedScore = stateData.predictedScore || 200; // AI-predicted score from API (200-800), default to 200 if not found
  const aiFeedback = stateData.aiFeedback; // AI-generated feedback from API
  const module1 = stateData.module1;
  const module2 = stateData.module2;
  const timeManagement = stateData.timeManagement;
  const difficultyBreakdown = stateData.difficultyBreakdown;
  const topicBreakdown = stateData.topicBreakdown || [];
  const questionDetails = stateData.questionDetails;

  const accuracy = Math.round((correctAnswers / totalQuestions) * 100);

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

  // Determine pacing verdict
  const getPacingVerdict = () => {
    if (timeManagement.under30s > 10) return { text: 'Too Rushed', color: 'text-red-600 dark:text-red-400' };
    if (timeManagement.over3min > 5) return { text: 'Too Slow', color: 'text-orange-600 dark:text-orange-400' };
    return { text: 'Well-Paced', color: 'text-green-600 dark:text-green-400' };
  };

  const pacingVerdict = getPacingVerdict();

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
                Mock Test Results
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {subject === 'math' ? 'Math' : 'English'} Section • Full Test Completed
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Detailed Analytics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overall Score Card */}
            <Card className="border-2 border-primary-500 dark:border-primary-400 bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-950 dark:to-blue-950">
              <CardBody className="p-8">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6">
                  <div className="bg-primary-500 rounded-full p-3 flex-shrink-0">
                    <TrendingUp className="text-white" size={32} />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h2 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 dark:text-white mb-2">
                      Estimated Score
                    </h2>
                    <p className="text-5xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                      {predictedScore}/800
                    </p>
                    <p className="text-lg text-gray-700 dark:text-gray-300">
                      {accuracy}% Accuracy • {correctAnswers} of {totalQuestions} Correct
                    </p>
                  </div>
                </div>

                {/* Module Breakdown */}
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-primary-200 dark:border-primary-800">
                  <div className="text-center p-4 bg-white/50 dark:bg-gray-900/50 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Module 1</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {module1.correct}/22
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      {formatTime(module1.time)} used
                    </p>
                  </div>
                  <div className="text-center p-4 bg-white/50 dark:bg-gray-900/50 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Module 2</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {module2.correct}/22
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      {formatTime(module2.time)} used
                    </p>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Time Management Analysis */}
            <Card>
              <CardHeader>
                <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Clock className="text-primary-600 dark:text-primary-400" size={20} />
                  Time Management Analysis
                </h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  {/* Pacing Verdict */}
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Overall Pacing</span>
                      <span className={`text-lg font-bold ${pacingVerdict.color}`}>
                        {pacingVerdict.text}
                      </span>
                    </div>
                  </div>

                  {/* Average Time */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Average Time Per Question
                      </span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        {formatTime(timeManagement.avgTime)}
                      </span>
                    </div>
                  </div>

                  {/* Module Time Comparison */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Module 1 Time</p>
                      <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                        {formatTime(module1.time)}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">of 35 min</p>
                    </div>
                    <div className="p-3 bg-purple-50 dark:bg-purple-950/30 rounded-lg">
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Module 2 Time</p>
                      <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                        {formatTime(module2.time)}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">of 35 min</p>
                    </div>
                  </div>

                  {/* Pacing Issues */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Zap className="text-orange-500" size={16} />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        <span className="font-semibold">{timeManagement.under30s}</span> rushed (&lt;30s)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="text-red-500" size={16} />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        <span className="font-semibold">{timeManagement.over3min}</span> slow (&gt;3min)
                      </span>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Difficulty Performance */}
            <Card>
              <CardHeader>
                <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <TrendingUp className="text-primary-600 dark:text-primary-400" size={20} />
                  Performance by Difficulty
                </h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  {/* Easy */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Easy Questions
                      </span>
                      <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                        {difficultyBreakdown.easy.correct}/{difficultyBreakdown.easy.total} ({Math.round((difficultyBreakdown.easy.correct / difficultyBreakdown.easy.total) * 100)}%)
                      </span>
                    </div>
                    <Progress value={(difficultyBreakdown.easy.correct / difficultyBreakdown.easy.total) * 100} color="primary" />
                  </div>

                  {/* Medium */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Medium Questions
                      </span>
                      <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                        {difficultyBreakdown.medium.correct}/{difficultyBreakdown.medium.total} ({Math.round((difficultyBreakdown.medium.correct / difficultyBreakdown.medium.total) * 100)}%)
                      </span>
                    </div>
                    <Progress value={(difficultyBreakdown.medium.correct / difficultyBreakdown.medium.total) * 100} color="primary" />
                  </div>

                  {/* Hard */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Hard Questions
                      </span>
                      <span className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                        {difficultyBreakdown.hard.correct}/{difficultyBreakdown.hard.total} ({Math.round((difficultyBreakdown.hard.correct / difficultyBreakdown.hard.total) * 100)}%)
                      </span>
                    </div>
                    <Progress value={(difficultyBreakdown.hard.correct / difficultyBreakdown.hard.total) * 100} color="primary" />
                  </div>
                </div>
              </CardBody>
            </Card>

            {/* Topic-Wise Breakdown */}
            {topicBreakdown.length > 0 && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <BookOpen className="text-primary-600 dark:text-primary-400" size={20} />
                    Performance by Topic
                  </h2>
                </CardHeader>
                <CardBody>
                  <div className="space-y-4">
                    {topicBreakdown.map((topic: any, index: number) => {
                      const topicAccuracy = Math.round((topic.correct / topic.total) * 100);
                      return (
                        <div key={index} className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-semibold text-gray-900 dark:text-white">{topic.topic}</h3>
                            <span className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                              {topic.correct}/{topic.total}
                            </span>
                          </div>
                          <Progress value={topicAccuracy} className="mb-2" />
                          <div className="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
                            <span>Accuracy: {topicAccuracy}%</span>
                            <span>Avg time: {formatTime(topic.avgTime)}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardBody>
              </Card>
            )}

            {/* Incorrect Questions Review */}
            {questionDetails && questionDetails.length > 0 && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <XCircle className="text-red-600 dark:text-red-400" size={20} />
                    Review Incorrect Questions ({questionDetails.filter((q: any) => !q.isCorrect).length})
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Click on any question to view the explanation
                  </p>
                </CardHeader>
                <CardBody>
                  <div className="space-y-3">
                    {questionDetails.filter((q: any) => !q.isCorrect).map((question: any) => {
                      const isExpanded = expandedQuestions.has(question.questionNumber);
                      return (
                        <div
                          key={question.questionNumber}
                          className="border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30 rounded-lg transition-all"
                        >
                          {/* Question Header - Always Visible */}
                          <button
                            onClick={() => toggleQuestion(question.questionNumber)}
                            className="w-full p-4 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <XCircle className="text-red-600 dark:text-red-400 flex-shrink-0" size={20} />
                              <div className="flex-1 text-left">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-semibold text-gray-900 dark:text-white">
                                    Question {question.questionNumber}
                                  </span>
                                  <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-200">
                                    Incorrect
                                  </span>
                                  {question.timeSpent && (
                                    <span className="text-xs text-gray-600 dark:text-gray-400">
                                      <Clock className="inline w-3 h-3 mr-1" />
                                      {formatTime(question.timeSpent)}
                                    </span>
                                  )}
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
                              <div className="pt-4 border-t border-red-200 dark:border-red-800">
                                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Question:</p>
                                <div className="text-gray-900 dark:text-white prose dark:prose-invert max-w-none">
                                  <ReactMarkdown
                                    remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                    rehypePlugins={[rehypeKatex]}
                                  >
                                    {formatQuestionText(question.questionText)}
                                  </ReactMarkdown>
                                </div>
                              </div>

                              {/* Your Answer */}
                              <div>
                                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Answer:</p>
                                <div className="p-3 rounded-lg bg-red-100 dark:bg-red-900/50 border border-red-300 dark:border-red-700">
                                  <div className="font-semibold text-gray-900 dark:text-white">
                                    {question.selectedAnswer
                                      ? (question.questionType === 'mcq'
                                        ? `${question.selectedAnswer}) ${question.options?.[question.selectedAnswer as keyof typeof question.options]}`
                                        : question.selectedAnswer)
                                      : 'Not answered'}
                                  </div>
                                </div>
                              </div>

                              {/* Correct Answer */}
                              <div>
                                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Correct Answer:</p>
                                <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/50 border border-green-300 dark:border-green-700">
                                  <div className="font-semibold text-gray-900 dark:text-white">
                                    {question.questionType === 'mcq'
                                      ? `${question.correctAnswer}) ${question.options?.[question.correctAnswer as keyof typeof question.options]}`
                                      : question.correctAnswer}
                                  </div>
                                </div>
                              </div>

                              {/* Explanation */}
                              {question.explanation && (
                                <div>
                                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Explanation:</p>
                                  <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                                    <div className="text-sm text-gray-700 dark:text-gray-300 prose dark:prose-invert max-w-none">
                                      <ReactMarkdown
                                        remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                        rehypePlugins={[rehypeKatex]}
                                      >
                                        {formatQuestionText(question.explanation)}
                                      </ReactMarkdown>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardBody>
              </Card>
            )}

            {/* All Question Details */}
            {questionDetails && questionDetails.length > 0 && (
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <BookOpen className="text-primary-600 dark:text-primary-400" size={20} />
                    All Questions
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
                                <div className="text-gray-900 dark:text-white prose dark:prose-invert max-w-none">
                                  <ReactMarkdown
                                    remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                    rehypePlugins={[rehypeKatex]}
                                  >
                                    {formatQuestionText(question.questionText)}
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
                                    {question.questionType === 'mcq'
                                      ? `${question.selectedAnswer}) ${question.options?.[question.selectedAnswer as keyof typeof question.options]}`
                                      : question.selectedAnswer}
                                  </div>
                                </div>
                              </div>

                              {/* Correct Answer (if incorrect) */}
                              {!question.isCorrect && (
                                <div>
                                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Correct Answer:</p>
                                  <div className="p-3 rounded-lg bg-green-100 dark:bg-green-900/50">
                                    <div className="font-semibold text-gray-900 dark:text-white">
                                      {question.questionType === 'mcq'
                                        ? `${question.correctAnswer}) ${question.options?.[question.correctAnswer as keyof typeof question.options]}`
                                        : question.correctAnswer}
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* Explanation */}
                              {question.explanation && (
                                <div>
                                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Explanation:</p>
                                  <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                                    <div className="text-sm text-gray-700 dark:text-gray-300 prose dark:prose-invert max-w-none">
                                      <ReactMarkdown
                                        remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: true }]]}
                                        rehypePlugins={[rehypeKatex]}
                                      >
                                        {formatQuestionText(question.explanation)}
                                      </ReactMarkdown>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardBody>
              </Card>
            )}
          </div>

          {/* Right Column - AI Recommendation & Actions */}
          <div className="space-y-6">
            {/* AI Recommendation */}
            <Card>
              <CardHeader>
                <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Brain className="text-primary-600 dark:text-primary-400" size={20} />
                  AI Analysis
                </h2>
              </CardHeader>
              <CardBody>
                <div className="space-y-4">
                  <div className="p-4 bg-primary-50 dark:bg-primary-950 rounded-lg border border-primary-200 dark:border-primary-800">
                    {aiFeedback ? (
                      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed prose prose-sm dark:prose-invert max-w-none">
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
                          Based on your {accuracy}% accuracy across {totalQuestions} questions, you've demonstrated {accuracy >= 80 ? 'strong' : accuracy >= 60 ? 'good' : 'developing'} understanding of the {subject === 'math' ? 'Math' : 'English'} section.
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mt-3">
                          Your pacing was <strong>{pacingVerdict.text.toLowerCase()}</strong>. {timeManagement.under30s > 5 ? 'Consider taking more time to carefully read each question.' : timeManagement.over3min > 5 ? 'Work on improving your speed without sacrificing accuracy.' : 'Your time management was effective throughout the test.'}
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mt-3">
                          Focus on reviewing incorrect answers and practice similar problems to strengthen weak areas.
                        </p>
                      </>
                    )}
                  </div>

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
                  Mock Test Complete!
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  You scored {predictedScore}/800 on the {subject === 'math' ? 'Math' : 'English'} section.
                </p>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

