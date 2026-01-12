import { AlertTriangle, ArrowLeft, Calculator, Clock, FileText, Timer } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { StartMockTestResponse } from '../lib/assessments';

interface MockModule2InstructionsState {
  subject: 'math' | 'english';
  studyPlanId?: string;
  mockTestData?: StartMockTestResponse;
}

export default function MockModule2InstructionsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as MockModule2InstructionsState | undefined;

  const subject = state?.subject || 'math';
  const studyPlanId = state?.studyPlanId;
  const mockTestData = state?.mockTestData;

  if (!mockTestData) {
    // If no data, redirect to dashboard
    navigate('/dashboard');
    return null;
  }

  const handleBackToModule1 = () => {
    navigate('/mock-test/attempt/module-1', {
      state: {
        subject,
        studyPlanId,
        mockTestData,
      },
    });
  };

  const handleContinueToModule2 = () => {
    navigate('/mock-test/attempt/module-2', {
      state: {
        subject,
        studyPlanId,
        mockTestData,
      },
    });
  };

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
                Module 1 Complete!
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Ready to begin Module 2 of the {subject === 'math' ? 'Math' : 'English'} section?
              </p>
            </div>

            {/* Module 2 Info */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8 pb-8 border-b border-gray-200 dark:border-gray-800">
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <FileText className="text-primary-600 dark:text-primary-400" size={20} />
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Questions</p>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  22
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">Questions 23-44</p>
              </div>

              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Clock className="text-primary-600 dark:text-primary-400" size={20} />
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Time Limit</p>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {perModuleMinutes}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">minutes</p>
              </div>
            </div>

            {/* Important Notice */}
            <div className="mb-8">
              <div className="p-4 bg-red-50 dark:bg-red-950/30 border-2 border-red-200 dark:border-red-800 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" size={24} />
                  <div>
                    <h3 className="text-lg font-semibold text-red-900 dark:text-red-100 mb-2">
                      Important Notice
                    </h3>
                    <p className="text-sm text-red-800 dark:text-red-200 mb-3">
                      Once you start Module 2, you will <strong>not be able to return to Module 1</strong>. Make sure you have completed all questions in Module 1 before proceeding.
                    </p>
                    <p className="text-sm text-red-800 dark:text-red-200">
                      If you need to review or change any answers in Module 1, click "Back to Module 1" now.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Guidelines */}
            <div className="space-y-4 mb-8">
              <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <FileText className="text-primary-600 dark:text-primary-400" size={20} />
                Module 2 Guidelines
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
                    <strong className="text-gray-900 dark:text-white">Auto-submit</strong> - Module 2 automatically submits after {perModuleMinutes} minutes
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <AlertTriangle className="text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" size={18} />
                  <span className="text-gray-700 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">No going back</strong> - You cannot return to Module 1 once you start Module 2
                  </span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleBackToModule1}
                variant="outline"
                className="flex-1"
                size="lg"
              >
                <ArrowLeft className="mr-2" size={18} />
                Back to Module 1
              </Button>
              <Button
                onClick={handleContinueToModule2}
                className="flex-1"
                size="lg"
              >
                Continue to Module 2
              </Button>
            </div>

            <p className="text-xs text-center text-gray-500 dark:text-gray-500 mt-4">
              Make sure you're ready before proceeding to Module 2
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

