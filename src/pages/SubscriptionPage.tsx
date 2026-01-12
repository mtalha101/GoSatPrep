import { ArrowLeft, Check, Crown, Sparkles, Zap } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../components/ui/Button';
import { Card, CardBody } from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import { useSubscription } from '../contexts/SubscriptionContext';
import { trackFacebookEvent } from '../lib/utils';

export default function SubscriptionPage() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [searchParams] = useSearchParams();
    const { offerings, purchasePackage, loading: subscriptionLoading, isSubscribed } = useSubscription();
    const [purchasingPackageId, setPurchasingPackageId] = useState<string | null>(null);

    const isFromOnboarding = searchParams.get('source') === 'onboarding';

    // If user is already subscribed, show a message instead
    if (!subscriptionLoading && isSubscribed) {
        return (
            <div className="min-h-screen flex justify-center px-3 sm:px-4 pt-20 sm:pt-24">
                <Card className="max-w-md w-full h-fit">
                    <CardBody className="text-center p-8 sm:p-12">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-6">
                            <Crown className="text-primary-600 dark:text-primary-400" size={32} />
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-gray-900 dark:text-white mb-3">
                            You're Already Premium!
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 mb-8">
                            You already have an active subscription. Enjoy unlimited access to all premium features.
                        </p>
                        <Button
                            onClick={() => navigate('/dashboard')}
                            className="w-full"
                            size="lg"
                        >
                            Go to Dashboard
                        </Button>
                    </CardBody>
                </Card>
            </div>
        );
    }

    const handlePurchase = async (pkg: any) => {
        setPurchasingPackageId(pkg.identifier);

        // Track InitiateCheckout event
        trackFacebookEvent('InitiateCheckout', {
            content_name: pkg.product.title,
            content_category: 'subscription',
            value: pkg.product.price,
            currency: pkg.product.currencyCode || 'USD',
        });

        try {
            const result = await purchasePackage(pkg);

            if (result.success) {
                // Track Subscribe event
                trackFacebookEvent('Subscribe', {
                    content_name: pkg.product.title,
                    content_category: 'subscription',
                    value: pkg.product.price,
                    currency: pkg.product.currencyCode || 'USD',
                });
                showToast('success', 'Subscription activated successfully! Welcome to Premium!');
                navigate('/dashboard');
            } else {
                showToast('error', result.error || 'Purchase failed. Please try again.');
            }
        } catch (error) {
            console.error('Purchase error:', error);
            showToast('error', 'An unexpected error occurred. Please try again.');
        } finally {
            setPurchasingPackageId(null);
        }
    };

    const handleContinueFree = () => {
        navigate('/dashboard');
    };

    const handleBack = () => {
        navigate(-1);
    };

    // Get monthly and quarterly packages
    const monthlyPackage = offerings?.availablePackages.find(pkg => pkg.packageType === 'monthly');
    const quarterlyPackage = offerings?.availablePackages.find(pkg => pkg.packageType === 'quarterly');

    const features = [
        'Unlimited lessons and practice tests',
        'AI-powered personalized study plans',
        'Detailed performance analytics',
        'Mock SAT tests with instant grading',
        'AI tutor for instant help',
        'Priority customer support',
    ];

    return (
        <div className="min-h-screen px-3 sm:px-4 py-4 sm:py-6">
            {/* Header with back button if not from onboarding */}
            {!isFromOnboarding && (
                <div className="max-w-6xl mx-auto mb-4">
                    <Button
                        variant="ghost"
                        onClick={handleBack}
                        className="flex items-center gap-2"
                    >
                        <ArrowLeft size={18} />
                        Back
                    </Button>
                </div>
            )}

            <div className="max-w-6xl mx-auto">
                {/* Hero Section */}
                <div className="text-center mb-8 sm:mb-12">
                    <div className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-4 py-2 rounded-full mb-4">
                        <Crown size={18} />
                        <span className="text-sm font-medium">Premium Access</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
                        Unlock Your Full Potential
                    </h1>
                    <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Get unlimited access to all features and maximize your SAT score with our AI-powered platform.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                    {/* Monthly Package */}
                    {monthlyPackage && (
                        <Card className="border-2 border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 transition-colors">
                            <CardBody className="p-6 sm:p-8 flex flex-col h-full">
                                <div className="flex items-center gap-2 mb-4">
                                    <Zap className="text-primary-600 dark:text-primary-400" size={24} />
                                    <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white">
                                        Monthly
                                    </h3>
                                </div>
                                <div className="mb-6 flex-1">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-bold text-gray-900 dark:text-white">
                                            {monthlyPackage.product.priceString}
                                        </span>
                                        <span className="text-gray-600 dark:text-gray-400">/month</span>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                                        Perfect for short-term prep
                                    </p>
                                </div>
                                <Button
                                    onClick={() => handlePurchase(monthlyPackage)}
                                    disabled={purchasingPackageId !== null || subscriptionLoading}
                                    loading={purchasingPackageId === monthlyPackage.identifier}
                                    className="w-full"
                                    size="lg"
                                >
                                    {purchasingPackageId === monthlyPackage.identifier ? 'Processing...' : 'Get Monthly'}
                                </Button>
                            </CardBody>
                        </Card>
                    )}

                    {/* Quarterly Package */}
                    {quarterlyPackage && (
                        <Card className="border-2 border-primary-500 dark:border-primary-500 relative overflow-hidden">
                            {/* Popular badge */}
                            <div className="absolute top-4 right-4 bg-secondary-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                Most Popular
                            </div>
                            <CardBody className="p-6 sm:p-8 flex flex-col h-full">
                                <div className="flex items-center gap-2 mb-4">
                                    <Sparkles className="text-primary-600 dark:text-primary-400" size={24} />
                                    <h3 className="text-xl font-heading font-bold text-gray-900 dark:text-white">
                                        Quarterly
                                    </h3>
                                </div>
                                <div className="mb-6 flex-1">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-bold text-gray-900 dark:text-white">
                                            {quarterlyPackage.product.priceString}
                                        </span>
                                        <span className="text-gray-600 dark:text-gray-400">/3 months</span>
                                    </div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                                        Best value for comprehensive prep
                                    </p>
                                    {monthlyPackage && (
                                        <p className="text-sm text-secondary-600 dark:text-secondary-400 font-semibold mt-2">
                                            Save {Math.round((1 - (quarterlyPackage.product.price / (monthlyPackage.product.price * 3))) * 100)}% compared to monthly
                                        </p>
                                    )}
                                </div>
                                <Button
                                    onClick={() => handlePurchase(quarterlyPackage)}
                                    disabled={purchasingPackageId !== null || subscriptionLoading}
                                    loading={purchasingPackageId === quarterlyPackage.identifier}
                                    className="w-full"
                                    size="lg"
                                    variant="primary"
                                >
                                    {purchasingPackageId === quarterlyPackage.identifier ? 'Processing...' : 'Get Quarterly'}
                                </Button>
                            </CardBody>
                        </Card>
                    )}
                </div>

                {/* Features Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 sm:mb-12">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="flex items-start gap-3 p-4 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800"
                        >
                            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mt-0.5">
                                <Check size={14} className="text-primary-600 dark:text-primary-400" />
                            </div>
                            <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                        </div>
                    ))}
                </div>

                {/* Loading state */}
                {subscriptionLoading && !offerings && (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
                        <p className="text-gray-600 dark:text-gray-400">Loading subscription options...</p>
                    </div>
                )}

                {/* No offerings available */}
                {!subscriptionLoading && !offerings && (
                    <div className="text-center py-12">
                        <p className="text-gray-600 dark:text-gray-400">
                            Subscription options are currently unavailable. Please try again later.
                        </p>
                    </div>
                )}

                {/* Continue for Free button (only from onboarding) */}
                {isFromOnboarding && (
                    <div className="text-center mt-8">
                        <Button
                            variant="ghost"
                            onClick={handleContinueFree}
                            disabled={purchasingPackageId !== null}
                            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                        >
                            Continue with Free Plan
                        </Button>
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                            Limited to 2 lessons and 2 practice tests
                        </p>
                    </div>
                )}

                {/* Trust indicators */}
                <div className="mt-12 text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                        Secure payment powered by RevenueCat
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                        Cancel anytime • Money-back guarantee • Trusted by thousands of students
                    </p>
                </div>
            </div>
        </div>
    );
}

