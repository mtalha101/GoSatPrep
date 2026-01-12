/**
 * Modal component that displays when user completes their study plan
 */

import { ArrowRight, Loader2, TrendingUp, Trophy } from 'lucide-react';
import { useState } from 'react';
import Button from './ui/Button';
import Modal from './ui/Modal';
import { useToast } from './ui/Toast';
import { regenerateStudyPlan } from '../lib/assessments';

interface StudyPlanCompletionModalProps {
    isOpen: boolean;
    onClose: () => void;
    subject: 'math' | 'english';
    predictedScore: number | undefined;
    userId: string;
    onRegenerateStarted?: () => void;
}

export default function StudyPlanCompletionModal({
    isOpen,
    onClose,
    subject,
    predictedScore,
    userId,
    onRegenerateStarted,
}: StudyPlanCompletionModalProps) {
    const displayScore = predictedScore || 200;
    const { showToast } = useToast();
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerateNewPlan = async () => {
        if (!userId) {
            showToast('error', 'User ID is required');
            return;
        }

        setIsGenerating(true);
        try {
            const result = await regenerateStudyPlan(userId, subject);

            if (result.success) {
                showToast('success', 'New study plan generation started! Check back in a few minutes.');
                onRegenerateStarted?.();
                onClose();
            } else {
                showToast('error', result.error || 'Failed to start study plan generation. Please try again.');
            }
        } catch (error) {
            console.error('Error regenerating study plan:', error);
            showToast('error', 'An error occurred. Please try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="md">
            <div className="space-y-6 py-4">
                {/* Celebration Header with Score */}
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full mb-4 animate-bounce">
                        <Trophy className="text-white" size={40} />
                    </div>
                    <h2 className="text-3xl font-heading font-bold text-gray-900 dark:text-white mb-2">
                        🎉 Study Plan Complete!
                    </h2>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                        Congratulations! You've finished your {subject === 'math' ? 'Math' : 'English'} study plan.
                    </p>

                    {/* Inline Predicted Score */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 dark:bg-primary-950 rounded-lg border border-primary-200 dark:border-primary-800">
                        <TrendingUp className="text-primary-600 dark:text-primary-400" size={20} />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                            Predicted Score:
                        </span>
                        <div className="flex items-end gap-1">
                            <span className="text-2xl font-bold text-primary-600 dark:text-primary-400 leading-none">
                                {displayScore}
                            </span>
                            <span className="text-sm text-gray-500 dark:text-gray-400 leading-none pb-0.5">
                                /800
                            </span>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="pt-2">
                    <p className="text-center text-gray-700 dark:text-gray-300 mb-6">
                        Ready to level up? Generate a new study plan to tackle your weak points and improve further!
                    </p>
                    <Button 
                        className="w-full" 
                        size="lg" 
                        onClick={handleGenerateNewPlan}
                        disabled={isGenerating}
                    >
                        <span className="flex items-center justify-center gap-2">
                            {isGenerating ? (
                                <>
                                    <Loader2 className="animate-spin" size={18} />
                                    Starting Generation...
                                </>
                            ) : (
                                <>
                                    Generate New Study Plan
                                    <ArrowRight size={18} />
                                </>
                            )}
                        </span>
                    </Button>
                </div>

                {/* Secondary Action */}
                <div className="flex justify-center pt-2">
                    <button
                        onClick={onClose}
                        className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                    >
                        Continue to Dashboard
                    </button>
                </div>
            </div>
        </Modal>
    );
}

