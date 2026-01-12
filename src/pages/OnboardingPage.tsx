import { BookOpen, Brain, Target } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import SequentialLoadingMessages from '../components/SequentialLoadingMessages';
import Button from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import Progress from '../components/ui/Progress';
import { useToast } from '../components/ui/Toast';
import { useAuth } from '../contexts/AuthContext';
import { generateStudyPlan, getAssessmentTest, getStudyPlanById, saveAssessmentAttempt } from '../lib/assessments';
import { formatTopicName } from '../lib/utils';
import type { AssessmentAnswer, AssessmentTest, StudyPlan } from '../types/database.types';

export default function OnboardingPage() {
  const { user, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();
  const subject = searchParams.get('subject') || 'math'; // Default to math if no param
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [test, setTest] = useState<AssessmentTest | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [startTime] = useState(Date.now());
  const [generatedPlan, setGeneratedPlan] = useState<StudyPlan | null>(null);

  useEffect(() => {
    // Load assessment test based on subject
    const loadTest = async () => {
      setLoading(true);
      try {
        const testId = subject === 'english'
          ? 'sat_reading_and_writing_diagnostic_test_1'
          : 'sat_math_diagnostic_test_1';
        const testData = await getAssessmentTest(testId);
        setTest(testData);
      } catch (error) {
        console.error('Error loading assessment test:', error);
      } finally {
        setLoading(false);
      }
    };

    loadTest();
  }, [subject]);

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: answer,
    });
  };

  const handleNext = () => {
    if (test && currentQuestionIndex < test.totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };


  const handleComplete = async () => {
    if (!test || !user) return;

    setLoading(true);
    try {
      // Prepare answers
      const answers: AssessmentAnswer[] = test.questions.map((question, index) => ({
        questionNumber: question.questionNumber,
        selectedAnswer: selectedAnswers[index] || '',
        isCorrect: selectedAnswers[index] === question.answer,
      }));

      // Calculate time spent
      const timeSpent = Math.round((Date.now() - startTime) / 60000);

      // Save assessment attempt
      const attemptId = await saveAssessmentAttempt(user.id, test, answers, timeSpent);

      // Move to loading screen
      setLoading(false);
      setStep(2.5);
      setIsGeneratingPlan(true);

      // Generate study plan
      const result = await generateStudyPlan(user.id, attemptId);

      setIsGeneratingPlan(false);

      if (result.success && result.studyPlanId) {
        // Fetch the generated study plan to display topics
        try {
          const plan = await getStudyPlanById(user.id, result.studyPlanId);
          setGeneratedPlan(plan);
        } catch (error) {
          console.error('Error fetching study plan:', error);
        }
        // Navigate to completion screen
        setStep(3);
      } else {
        // Show error but still allow user to proceed
        showToast('error', 'Failed to generate study plan. You can still view your results.');
        setStep(3);
      }
    } catch (error) {
      console.error('Error saving assessment:', error);
      showToast('error', 'An error occurred. Please try again.');
      setIsGeneratingPlan(false);
      setLoading(false);
    }
  };

  const handleDashboard = async () => {
    // Refresh profile to ensure completedAssessments is updated
    await refreshProfile();
    // Navigate to subscription page after onboarding
    navigate('/subscribe?source=onboarding');
  };

  // Welcome screen
  if (step === 1) {
    return (
      <div className="min-h-screen flex items-center justify-center px-3 sm:px-4 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          <Card>
            <CardBody className="text-center space-y-4 sm:space-y-6 p-6 sm:p-8 md:p-12">
              <div className="bg-primary-500 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto">
                <Target className="text-white w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" size={24} />
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-gray-900 dark:text-white">
                {subject === 'english' ? 'SAT English Diagnostic Test' : 'Welcome to SAT Prep AI!'}
              </h1>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 px-2">
                {subject === 'english'
                  ? "Let's assess your English skills with this diagnostic test to identify your strengths and areas for improvement."
                  : "Let's start with a quick diagnostic test to understand your current level and create a personalized study plan just for you."}
              </p>
              <div className="space-y-2 sm:space-y-3 text-left max-w-md mx-auto">
                <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <Brain className="text-primary-600 dark:text-primary-400 flex-shrink-0 w-4.5 h-4.5 sm:w-5 sm:h-5" size={18} />
                  <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300">
                    20-minute diagnostic test
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <BookOpen className="text-primary-600 dark:text-primary-400 flex-shrink-0 w-4.5 h-4.5 sm:w-5 sm:h-5" size={18} />
                  <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300">
                    AI-generated personalized study plan
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <Target className="text-primary-600 dark:text-primary-400 flex-shrink-0 w-4.5 h-4.5 sm:w-5 sm:h-5" size={18} />
                  <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300">
                    Start learning immediately
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                {loading ? (
                  <Button size="lg" disabled className="w-full sm:w-auto">
                    Loading Test...
                  </Button>
                ) : (
                  <Button onClick={() => setStep(2)} size="lg" className="w-full sm:w-auto">
                    Start Diagnostic Test
                  </Button>
                )}
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    );
  }

  // Question screen
  if (step === 2 && test) {
    const currentQuestion = test.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / test.totalQuestions) * 100;

    return (
      <div className="min-h-screen flex items-center justify-center px-3 sm:px-4 py-4 sm:py-6">
        <div className="max-w-4xl w-full">
          <Card>
            <CardBody className="p-4 sm:p-6 md:p-8">
              <div className="mb-4 sm:mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-heading font-semibold text-gray-900 dark:text-white">
                    {test.testName}
                  </h2>
                  <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                    Question {currentQuestionIndex + 1} of {test.totalQuestions}
                  </span>
                </div>
                <Progress value={progress} />
              </div>

              <div className="space-y-4 sm:space-y-6">
                {/* Display passage if present in the question */}
                {currentQuestion.passage && (
                  <div className="p-4 sm:p-6 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                      <BookOpen size={16} />
                      Reading Passage
                    </h4>
                    <div className="prose dark:prose-invert max-w-none">
                      <p className="text-sm sm:text-base leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-line">
                        {currentQuestion.passage}
                      </p>
                    </div>
                  </div>
                )}
                
                <div>
                  <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-3 sm:mb-4">
                    {currentQuestion.questionText}
                  </h3>
                  <div className="space-y-2 sm:space-y-3">
                    {Object.entries(currentQuestion.options)
                      .sort(([keyA], [keyB]) => keyA.localeCompare(keyB))
                      .map(([key, value]) => (
                        <button
                          key={key}
                          onClick={() => handleAnswerSelect(key)}
                          className={`w-full text-left p-3 sm:p-4 rounded-lg border-2 transition-colors text-sm sm:text-base ${selectedAnswers[currentQuestionIndex] === key
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-950'
                            : 'border-gray-200 dark:border-gray-700 hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950'
                            }`}
                        >
                          <span className="font-medium text-gray-900 dark:text-white">
                            {key}. {value}
                          </span>
                        </button>
                      ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:justify-between gap-2 sm:gap-0 pt-3 sm:pt-4">
                  <Button
                    variant="ghost"
                    onClick={handlePrevious}
                    disabled={currentQuestionIndex === 0 || loading}
                    className="order-2 sm:order-1"
                  >
                    Previous
                  </Button>
                  <div className="flex gap-2 sm:gap-3 order-1 sm:order-2">
                    {currentQuestionIndex === test.totalQuestions - 1 ? (
                      <Button
                        onClick={handleComplete}
                        className="flex-1 sm:flex-none"
                        disabled={loading}
                        loading={loading}
                      >
                        Complete Test
                      </Button>
                    ) : (
                      <Button
                        onClick={handleNext}
                        className="flex-1 sm:flex-none"
                        disabled={loading}
                      >
                        Next
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    );
  }

  // Loading screen - Generating study plan
  if (step === 2.5) {
    return (
      <div className="min-h-screen flex items-center justify-center px-3 sm:px-4 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          <Card>
            <CardBody className="text-center space-y-4 sm:space-y-6 p-6 sm:p-8 md:p-12">
              <div className="bg-primary-500 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto">
                <Brain className="text-white w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" size={24} />
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-gray-900 dark:text-white">
                Creating Your Study Plan
              </h1>
              <SequentialLoadingMessages isLoading={isGeneratingPlan} />
            </CardBody>
          </Card>
        </div>
      </div>
    );
  }

  // Completion screen
  if (step === 3) {
    return (
      <div className="min-h-screen flex items-center justify-center px-3 sm:px-4 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          <Card>
            <CardBody className="text-center space-y-4 sm:space-y-6 p-6 sm:p-8 md:p-12">
              <div className="bg-secondary-500 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto">
                <Target className="text-white w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" size={24} />
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-gray-900 dark:text-white">
                Your Study Plan is Ready!
              </h1>
              <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 px-2">
                Based on your diagnostic test, we've created a personalized study plan to help you
                reach your target score.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 text-left">
                <div className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-1.5 sm:mb-2">
                    Focus Areas
                  </h3>
                  <ul className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 space-y-0.5 sm:space-y-1">
                    {generatedPlan && generatedPlan.focusAreas && generatedPlan.focusAreas.length > 0 ? (
                      generatedPlan.focusAreas.slice(0, 3).map((area, index) => (
                        <li key={index}>• {formatTopicName(area)}</li>
                      ))
                    ) : (
                      <>
                        <li>• Algebra</li>
                        <li>• Reading Comprehension</li>
                        <li>• Grammar & Punctuation</li>
                      </>
                    )}
                  </ul>
                </div>
                <div className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                  <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-1.5 sm:mb-2">
                    Study Items
                  </h3>
                  <ul className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 space-y-0.5 sm:space-y-1">
                    {generatedPlan && generatedPlan.planItems ? (
                      <>
                        <li>• {generatedPlan.planItems.length} learning items</li>
                        <li>• {generatedPlan.planItems.filter(item => item.type === 'lesson').length} lessons</li>
                        <li>• {generatedPlan.planItems.filter(item => item.type === 'practice').length} practice sets</li>
                      </>
                    ) : (
                      <>
                        <li>• 30 minutes daily</li>
                        <li>• 5 days per week</li>
                        <li>• Mock test every 2 weeks</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
              <Button onClick={handleDashboard} size="lg" className="w-full sm:w-auto">
                Continue
              </Button>
            </CardBody>
          </Card>
        </div>
      </div>
    );
  }

  return null;
}
