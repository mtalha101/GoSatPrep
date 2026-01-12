import { collection, doc, getDoc, getDocs, limit, query, where } from 'firebase/firestore';
import { AlertCircle, Calculator, Clock, FileText, Timer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import SequentialLoadingMessages from '../components/SequentialLoadingMessages';
import Button from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import { useAuth } from '../contexts/AuthContext';
import { fetchMockTestFromFirestore, startMockTest, StartMockTestResponse } from '../lib/assessments';
import { db } from '../lib/firebase';

interface MockInstructionsState {
  subject: 'math' | 'english';
  studyPlanId?: string;
}

const generatingMessages = [
  'Analyzing your performance...',
  'Generating most suitable questions...',
  'Calibrating difficulty levels...',
  'Preparing your test modules...',
  'Almost ready...',
];

type LoadingScenario = 'resuming' | 'loading' | 'generating' | null;

export default function MockInstructionsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();
  const state = location.state as MockInstructionsState | undefined;

  const [isLoading, setIsLoading] = useState(true);
  const [loadingScenario, setLoadingScenario] = useState<LoadingScenario>(null);
  const [mockTestData, setMockTestData] = useState<StartMockTestResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const subject = state?.subject || 'math';
  const studyPlanId = state?.studyPlanId;

  // Load mock test data on mount with three-scenario logic
  useEffect(() => {
    const loadMockTest = async () => {
      if (!user?.id) {
        showToast('error', 'Please log in to take the mock test');
        navigate('/login');
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        // SCENARIO 1: Check for existing in-progress attempt
        console.log('[MockInstructions] Checking for existing attempt...');

        // Query for active mock test attempts for this subject
        const attemptsRef = collection(db, 'users', user.id, 'mock_test_attempts');
        const attemptsQuery = query(
          attemptsRef,
          where('subject', '==', subject),
          where('status', '==', 'in_progress'),
          limit(1)
        );
        const attemptsSnapshot = await getDocs(attemptsQuery);

        if (!attemptsSnapshot.empty) {
          // Found existing attempt - resume directly
          const attemptDoc = attemptsSnapshot.docs[0];
          const attemptData = attemptDoc.data();
          const attemptId = attemptDoc.id;

          console.log('[MockInstructions] Found existing attempt, resuming...');
          setLoadingScenario('resuming');

          // Fetch mock test from Firestore
          const mockTest = await fetchMockTestFromFirestore(attemptId);

          if (!mockTest) {
            throw new Error('Mock test data not found');
          }

          // Navigate directly to the attempt page with the data
          navigate(`/mock-test/attempt/module-${attemptData.currentModule}`, {
            state: {
              subject,
              studyPlanId,
              mockTestData: mockTest,
              isResuming: true,
            },
            replace: true,
          });
          return;
        }

        // SCENARIO 2: Check study plan for mockTestId
        console.log('[MockInstructions] No attempt found, checking study plan...');

        let mockTestId: string | null = null;

        if (studyPlanId) {
          const studyPlanDoc = await getDoc(doc(db, 'users', user.id, 'study_plans', studyPlanId));
          if (studyPlanDoc.exists()) {
            const studyPlanData = studyPlanDoc.data();
            mockTestId = studyPlanData.mockTestId || null;
          }
        }

        if (mockTestId) {
          // Found mockTestId in study plan - load from Firestore
          console.log('[MockInstructions] Found mockTestId in study plan, loading from Firestore...');
          setLoadingScenario('loading');

          const mockTest = await fetchMockTestFromFirestore(mockTestId);

          if (mockTest) {
            // Successfully loaded from Firestore
            setMockTestData(mockTest);
            setIsLoading(false);
            return;
          }

          console.log('[MockInstructions] Mock test not found in Firestore, falling back to API...');
        }

        // SCENARIO 3: Generate new mock test via API
        console.log('[MockInstructions] Generating new mock test via API...');
        setLoadingScenario('generating');

        const response = await startMockTest(user.id, subject);

        if (!response.success) {
          throw new Error('Failed to generate mock test');
        }

        setMockTestData(response);
        setIsLoading(false);
      } catch (err) {
        console.error('Error loading mock test:', err);
        setError(err instanceof Error ? err.message : 'Failed to load mock test');
        setIsLoading(false);
        showToast('error', 'Failed to load mock test. Please try again.');
      }
    };

    loadMockTest();
  }, [user?.id, subject, studyPlanId]);

  const handleStartTest = () => {
    if (!mockTestData) {
      showToast('error', 'Mock test data not loaded');
      return;
    }

    // Pass the mock test data to the attempt page
    navigate('/mock-test/attempt/module-1', {
      state: {
        subject,
        studyPlanId,
        mockTestData, // Pass the loaded data
      },
    });
  };

  // Loading state with different messages based on scenario
  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-4 py-6">
        <div className="max-w-md w-full">
          {loadingScenario === 'resuming' && (
            <SequentialLoadingMessages isLoading={true} messages={['Resuming mock test...']} />
          )}
          {loadingScenario === 'loading' && (
            <SequentialLoadingMessages isLoading={true} messages={['Loading mock test...']} />
          )}
          {loadingScenario === 'generating' && (
            <SequentialLoadingMessages isLoading={true} messages={generatingMessages} />
          )}
          {!loadingScenario && (
            <SequentialLoadingMessages isLoading={true} messages={['Loading...']} />
          )}
        </div>
      </div>
    );
  }

  // Error state
  if (error || !mockTestData) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-4 py-6">
        <div className="max-w-md w-full">
          <Card>
            <CardBody className="text-center p-8">
              <div className="bg-red-100 dark:bg-red-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="text-red-600 dark:text-red-400" size={32} />
              </div>
              <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-4">
                Failed to Load Mock Test
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">
                {error || 'Unable to generate mock test. Please try again.'}
              </p>
              <div className="flex gap-3">
                <Button
                  onClick={() => navigate('/dashboard')}
                  variant="outline"
                  className="flex-1"
                >
                  Back to Dashboard
                </Button>
                <Button
                  onClick={() => window.location.reload()}
                  className="flex-1"
                >
                  Try Again
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    );
  }

  const totalMinutes = Math.floor(mockTestData.totalTime / 60);
  const perModuleMinutes = Math.floor(mockTestData.timePerModule / 60);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-4 py-6">
      <div className="max-w-3xl w-full">
        <Card>
          <CardBody className="p-8 sm:p-12">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="bg-primary-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="text-white" size={32} />
              </div>
              <h1 className="text-3xl sm:text-4xl font-heading font-bold text-gray-900 dark:text-white mb-2">
                {subject === 'math' ? 'Math' : 'English'} Section Mock Test
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Full-length practice test to evaluate your progress
              </p>
            </div>

            {/* Test Info - Using API Data */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8 pb-8 border-b border-gray-200 dark:border-gray-800">
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <FileText className="text-primary-600 dark:text-primary-400" size={20} />
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Modules</p>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {mockTestData.totalModules}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  {mockTestData.module1.totalQuestions} questions each
                </p>
              </div>

              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Clock className="text-primary-600 dark:text-primary-400" size={20} />
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Duration</p>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {totalMinutes}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">minutes total</p>
              </div>

              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Timer className="text-primary-600 dark:text-primary-400" size={20} />
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Per Module</p>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {perModuleMinutes}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">minutes each</p>
              </div>
            </div>

            {/* Instructions */}
            <div className="space-y-4 mb-8">
              <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <AlertCircle className="text-primary-600 dark:text-primary-400" size={20} />
                Test Guidelines
              </h2>

              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Calculator className="text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-gray-700 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">Calculator available</strong> - Use the on-screen calculator for all calculations
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <Timer className="text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-gray-700 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">Auto-submit</strong> - Each module automatically submits after 35 minutes
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <AlertCircle className="text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-gray-700 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">No going back</strong> - You cannot return to previous modules once submitted
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <FileText className="text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-gray-700 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">Answer all questions</strong> - Try to complete all questions before time expires
                  </span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => navigate('/dashboard')}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleStartTest}
                className="flex-1"
                size="lg"
              >
                Start Module 1
              </Button>
            </div>

            <p className="text-xs text-center text-gray-500 dark:text-gray-500 mt-4">
              Make sure you have a stable internet connection and enough time to complete the test
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

