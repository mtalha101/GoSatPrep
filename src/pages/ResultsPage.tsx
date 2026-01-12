import { Award, BookOpen, Calendar, Target, TrendingUp } from 'lucide-react';
import Badge from '../components/ui/Badge';
import { Card, CardBody, CardHeader } from '../components/ui/Card';
import Progress from '../components/ui/Progress';
import { cn } from '../lib/utils';

export default function ResultsPage() {
  const recentPerformance = [
    { week: 'Week 1', math: 60, english: 65 },
    { week: 'Week 2', math: 68, english: 70 },
    { week: 'Week 3', math: 72, english: 75 },
    { week: 'Week 4', math: 78, english: 80 },
  ];

  const topicMastery = [
    { topic: 'Algebra', proficiency: 85, subject: 'math' },
    { topic: 'Geometry', proficiency: 72, subject: 'math' },
    { topic: 'Reading', proficiency: 88, subject: 'english' },
    { topic: 'Grammar', proficiency: 76, subject: 'english' },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">
          Results & Analytics
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Track your progress and identify areas for improvement
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardBody className="text-center">
            <div className="bg-primary-100 dark:bg-primary-950 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Target className="text-primary-600 dark:text-primary-400" size={20} />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              456
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Questions Attempted
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <div className="bg-secondary-100 dark:bg-secondary-950 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="text-secondary-600 dark:text-secondary-400" size={20} />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              78%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Overall Accuracy
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <div className="bg-accent-100 dark:bg-accent-950 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Award className="text-accent-600 dark:text-accent-400" size={20} />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              12
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Achievements
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <div className="bg-primary-100 dark:bg-primary-950 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Calendar className="text-primary-600 dark:text-primary-400" size={20} />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              28
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Days Active
            </div>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
            Strengths & Weaknesses
          </h2>
        </CardHeader>
        <CardBody>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-secondary-600 dark:text-secondary-400 mb-2">
                Strengths
              </h3>
              <div className="space-y-2">
                {topicMastery
                  .filter((t) => t.proficiency >= 80)
                  .map((topic) => (
                    <div
                      key={topic.topic}
                      className="flex items-center justify-between p-2 bg-secondary-50 dark:bg-secondary-950 rounded-lg"
                    >
                      <span className="text-gray-900 dark:text-white font-medium">
                        {topic.topic}
                      </span>
                      <Badge variant="secondary">{topic.proficiency}%</Badge>
                    </div>
                  ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-accent-600 dark:text-accent-400 mb-2">
                Areas to Improve
              </h3>
              <div className="space-y-2">
                {topicMastery
                  .filter((t) => t.proficiency < 80)
                  .map((topic) => (
                    <div
                      key={topic.topic}
                      className="flex items-center justify-between p-2 bg-accent-50 dark:bg-accent-950 rounded-lg"
                    >
                      <span className="text-gray-900 dark:text-white font-medium">
                        {topic.topic}
                      </span>
                      <Badge variant="accent">{topic.proficiency}%</Badge>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
              Recent Performance
            </h2>
          </CardHeader>
          <CardBody className="space-y-4">
            {recentPerformance.map((week, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    {week.week}
                  </span>
                  <div className="flex gap-4 text-xs font-medium">
                    <span className="text-secondary-600 dark:text-secondary-400">
                      Math: {week.math}%
                    </span>
                    <span className="text-primary-600 dark:text-primary-400">
                      English: {week.english}%
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                        <div className="w-2 h-2 bg-secondary-500 rounded-full" />
                        Math
                      </span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        {week.math}%
                      </span>
                    </div>
                    <Progress value={week.math} color="secondary" className="h-2.5" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                        <div className="w-2 h-2 bg-primary-500 rounded-full" />
                        English
                      </span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">
                        {week.english}%
                      </span>
                    </div>
                    <Progress value={week.english} color="primary" className="h-2.5" />
                  </div>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
              Topic Mastery
            </h2>
          </CardHeader>
          <CardBody>
            <div className="space-y-3">
              {topicMastery.map((topic, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <BookOpen
                        size={18}
                        className={cn(
                          'flex-shrink-0',
                          topic.subject === 'math'
                            ? 'text-secondary-600 dark:text-secondary-400'
                            : 'text-primary-600 dark:text-primary-400'
                        )}
                      />
                      <span className="font-medium text-gray-900 dark:text-white">
                        {topic.topic}
                      </span>
                      <Badge
                        variant={topic.subject === 'math' ? 'secondary' : 'primary'}
                        className="text-xs"
                      >
                        {topic.subject}
                      </Badge>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {topic.proficiency}%
                    </span>
                  </div>
                  <Progress
                    value={topic.proficiency}
                    color={topic.subject === 'math' ? 'secondary' : 'primary'}
                    className="h-3"
                  />
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
