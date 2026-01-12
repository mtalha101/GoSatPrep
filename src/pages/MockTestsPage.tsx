import { Clock, FileText, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Card, CardBody, CardHeader } from '../components/ui/Card';

export default function MockTestsPage() {
  const mockTests = [
    {
      id: 1,
      name: 'SAT Practice Test 1',
      difficulty: 'medium',
      duration: 180,
      totalQuestions: 154,
      attemptCount: 0,
      bestScore: null,
    },
    {
      id: 2,
      name: 'SAT Practice Test 2',
      difficulty: 'medium',
      duration: 180,
      totalQuestions: 154,
      attemptCount: 1,
      bestScore: 1280,
    },
    {
      id: 3,
      name: 'SAT Practice Test 3',
      difficulty: 'hard',
      duration: 180,
      totalQuestions: 154,
      attemptCount: 0,
      bestScore: null,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">
          Mock Tests
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Full-length practice tests to prepare for test day
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTests.map((test) => (
          <Card key={test.id} hover className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between mb-2">
                <div className="bg-primary-100 dark:bg-primary-950 w-12 h-12 rounded-lg flex items-center justify-center">
                  <FileText className="text-primary-600 dark:text-primary-400" size={24} />
                </div>
                <Badge variant={test.difficulty === 'hard' ? 'error' : 'accent'}>
                  {test.difficulty.toUpperCase()}
                </Badge>
              </div>
              <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
                {test.name}
              </h3>
            </CardHeader>
            <CardBody className="flex flex-col flex-1">
              <div className="space-y-4 flex-1">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Duration</span>
                    <div className="flex items-center gap-1 font-medium text-gray-900 dark:text-white">
                      <Clock size={16} />
                      {test.duration} min
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Questions</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {test.totalQuestions}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Attempts</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {test.attemptCount}
                    </span>
                  </div>
                </div>

                {test.bestScore && (
                  <div className="flex items-center gap-2 p-3 bg-secondary-50 dark:bg-secondary-950 rounded-lg">
                    <TrendingUp className="text-secondary-600 dark:text-secondary-400" size={18} />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      Best Score:
                    </span>
                    <span className="font-bold text-secondary-600 dark:text-secondary-400">
                      {test.bestScore}
                    </span>
                  </div>
                )}
              </div>

              <Link to={`/mock-tests/${test.id}/attempt`}>
                <Button className="w-full mt-4">
                  {test.attemptCount > 0 ? 'Retake Test' : 'Start Test'}
                </Button>
              </Link>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
