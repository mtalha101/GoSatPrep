import { BookOpen, Filter } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { Card, CardBody, CardHeader } from '../components/ui/Card';

export default function PracticePage() {
  const [selectedSubject, setSelectedSubject] = useState<'all' | 'math' | 'english'>('all');

  const topics = [
    {
      id: 1,
      subject: 'math',
      name: 'Algebra',
      subtopics: ['Linear Equations', 'Quadratic Equations', 'Inequalities'],
      questionsAvailable: 250,
      completedQuestions: 120,
      accuracy: 78,
    },
    {
      id: 2,
      subject: 'math',
      name: 'Geometry',
      subtopics: ['Triangles', 'Circles', 'Coordinate Geometry'],
      questionsAvailable: 180,
      completedQuestions: 45,
      accuracy: 65,
    },
    {
      id: 3,
      subject: 'english',
      name: 'Reading Comprehension',
      subtopics: ['Main Ideas', 'Inference', 'Vocabulary in Context'],
      questionsAvailable: 300,
      completedQuestions: 180,
      accuracy: 82,
    },
    {
      id: 4,
      subject: 'english',
      name: 'Writing & Language',
      subtopics: ['Grammar', 'Punctuation', 'Style & Tone'],
      questionsAvailable: 220,
      completedQuestions: 95,
      accuracy: 71,
    },
  ];

  const filteredTopics = selectedSubject === 'all'
    ? topics
    : topics.filter(t => t.subject === selectedSubject);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900 dark:text-white">
          Practice Questions
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Choose a topic to start practicing
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2">
          <Button
            variant={selectedSubject === 'all' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setSelectedSubject('all')}
          >
            All Topics
          </Button>
          <Button
            variant={selectedSubject === 'math' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setSelectedSubject('math')}
          >
            Math
          </Button>
          <Button
            variant={selectedSubject === 'english' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setSelectedSubject('english')}
          >
            English
          </Button>
        </div>

        <Button variant="outline" size="sm">
          <Filter size={16} />
          Filter by Difficulty
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredTopics.map((topic) => (
          <Card key={topic.id} hover>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-heading font-semibold text-gray-900 dark:text-white">
                      {topic.name}
                    </h3>
                    <Badge variant={topic.subject === 'math' ? 'secondary' : 'primary'}>
                      {topic.subject.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {topic.subtopics.join(' • ')}
                  </p>
                </div>
                <div className="bg-primary-100 dark:bg-primary-950 w-12 h-12 rounded-lg flex items-center justify-center">
                  <BookOpen className="text-primary-600 dark:text-primary-400" size={24} />
                </div>
              </div>
            </CardHeader>
            <CardBody>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Progress</span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {topic.completedQuestions} / {topic.questionsAvailable} questions
                  </span>
                </div>
                <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-500 rounded-full transition-all"
                    style={{
                      width: `${(topic.completedQuestions / topic.questionsAvailable) * 100}%`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary-600 dark:text-secondary-400">
                      {topic.accuracy}%
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Accuracy</div>
                  </div>
                  <Link to="/practice/attempt">
                    <Button>Start Practice</Button>
                  </Link>
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
