import { Offerings, Package, Purchases } from '@revenuecat/purchases-js';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import type { Offering, PackageType, SubscriptionStatus } from '../types';
import { useAuth } from './AuthContext';

interface SubscriptionContextType {
    isSubscribed: boolean;
    subscriptionStatus: SubscriptionStatus;
    subscriptionType: PackageType | null;
    offerings: Offering | null;
    loading: boolean;
    managementURL: string | null;
    purchasePackage: (pkg: any) => Promise<{ success: boolean; error?: string }>;
    restorePurchases: () => Promise<{ success: boolean; error?: string }>;
    refreshSubscriptionStatus: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function SubscriptionProvider({ children }: { children: ReactNode }) {
    const { user } = useAuth();
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus>('free');
    const [subscriptionType, setSubscriptionType] = useState<PackageType | null>(null);
    const [offerings, setOfferings] = useState<Offering | null>(null);
    const [loading, setLoading] = useState(true);
    const [initialized, setInitialized] = useState(false);
    const [managementURL, setManagementURL] = useState<string | null>(null);

    // Initialize RevenueCat SDK
    useEffect(() => {
        const initializeRevenueCat = async () => {
            try {
                const apiKey = import.meta.env.VITE_REVENUECAT_API_KEY;

                if (!apiKey || apiKey === 'your_revenuecat_api_key_here') {
                    console.warn('RevenueCat API key not configured. Subscription features will be disabled.');
                    setLoading(false);
                    return;
                }

                // Only initialize if we have a real user ID
                if (!user?.id) {
                    console.log('Waiting for user authentication before initializing RevenueCat');
                    setLoading(false);
                    return;
                }

                // Initialize Purchases SDK with authenticated user ID
                await Purchases.configure(apiKey, user.id);
                setInitialized(true);
            } catch (error) {
                console.error('Failed to initialize RevenueCat:', error);
                setLoading(false);
            }
        };

        initializeRevenueCat();
    }, [user?.id]);

    // Fetch offerings when SDK is initialized
    useEffect(() => {
        if (!initialized) return;

        const fetchOfferings = async () => {
            try {
                const offerings: Offerings = await Purchases.getSharedInstance().getOfferings();

                if (offerings.current) {
                    const currentOffering = offerings.current;

                    // Map RevenueCat packages to our format
                    const availablePackages = currentOffering.availablePackages.map((pkg: Package) => {
                        const product = pkg.rcBillingProduct;

                        // Determine package type - use RevenueCat's packageType or infer from identifier
                        let packageType: PackageType = 'monthly';

                        // Check if pkg has a packageType property from RevenueCat
                        const rcPackageType = (pkg as any).packageType;

                        if (rcPackageType) {
                            // Map RevenueCat's package type constants
                            const typeString = rcPackageType.toString().toLowerCase();
                            if (typeString.includes('three_month') || typeString.includes('quarterly')) {
                                packageType = 'quarterly';
                            } else if (typeString.includes('annual') || typeString.includes('yearly')) {
                                packageType = 'annual';
                            } else if (typeString.includes('month')) {
                                packageType = 'monthly';
                            }
                        } else {
                            // Fallback: check identifier and product identifier
                            const identifier = pkg.identifier.toLowerCase();
                            const productIdentifier = product.identifier.toLowerCase();

                            if (identifier.includes('quarterly') || identifier.includes('three_month') ||
                                productIdentifier.includes('quarterly') || productIdentifier.includes('three_month')) {
                                packageType = 'quarterly';
                            } else if (identifier.includes('annual') || identifier.includes('year') ||
                                productIdentifier.includes('annual') || productIdentifier.includes('year')) {
                                packageType = 'annual';
                            }
                        }

                        console.log('RevenueCat Package:', {
                            identifier: pkg.identifier,
                            productIdentifier: product.identifier,
                            detectedType: packageType,
                            rcPackageType: rcPackageType,
                        });

                        return {
                            identifier: pkg.identifier,
                            packageType,
                            product: {
                                identifier: product.identifier,
                                title: product.displayName || product.identifier,
                                description: product.description || '',
                                price: product.currentPrice.amount,
                                priceString: product.currentPrice.formattedPrice,
                                currencyCode: product.currentPrice.currency,
                            },
                            rcPackage: pkg, // Store the original RevenueCat Package
                        };
                    });

                    setOfferings({
                        identifier: currentOffering.identifier,
                        availablePackages,
                    });
                }
            } catch (error) {
                console.error('Failed to fetch offerings:', error);
            }
        };

        fetchOfferings();
    }, [initialized]);

    // Check subscription status when user changes or SDK is initialized
    useEffect(() => {
        if (!initialized || !user) {
            setLoading(false);
            return;
        }

        refreshSubscriptionStatus();
    }, [initialized, user]);

    const refreshSubscriptionStatus = async () => {
        if (!initialized) {
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            const customerInfo = await Purchases.getSharedInstance().getCustomerInfo();

            // Check if user has any active entitlements
            const hasActiveEntitlement = Object.keys(customerInfo.entitlements.active).length > 0;

            setIsSubscribed(hasActiveEntitlement);
            setSubscriptionStatus(hasActiveEntitlement ? 'active' : 'free');

            // Get management URL for subscription management
            setManagementURL(customerInfo.managementURL || null);

            // Determine subscription type from active subscriptions
            if (hasActiveEntitlement) {
                const activeProducts = Array.from(customerInfo.activeSubscriptions);
                if (activeProducts.length > 0) {
                    const productId = activeProducts[0].toLowerCase();
                    if (productId.includes('quarterly')) {
                        setSubscriptionType('quarterly');
                    } else if (productId.includes('annual')) {
                        setSubscriptionType('annual');
                    } else {
                        setSubscriptionType('monthly');
                    }
                }
            } else {
                setSubscriptionType(null);
            }
        } catch (error) {
            console.error('Failed to get customer info:', error);
            setIsSubscribed(false);
            setSubscriptionStatus('free');
            setSubscriptionType(null);
            setManagementURL(null);
        } finally {
            setLoading(false);
        }
    };

    const purchasePackage = async (pkg: any): Promise<{ success: boolean; error?: string }> => {
        if (!initialized) {
            return { success: false, error: 'RevenueCat not initialized' };
        }

        try {
            // Use the original RevenueCat Package if available
            const rcPackage = pkg.rcPackage || pkg;

            // Prepare purchase parameters with customer email and metadata
            const purchaseParams: any = {
                rcPackage,
            };

            // Add customer email if available
            if (user?.email) {
                purchaseParams.customerEmail = user.email;
            }

            // Add metadata
            purchaseParams.metadata = {
                userId: user?.id || 'unknown',
                timestamp: new Date().toISOString(),
                platform: 'web',
                packageType: pkg.packageType || 'unknown',
            };

            const purchaseResult = await Purchases.getSharedInstance().purchase(purchaseParams);

            if (purchaseResult.customerInfo) {
                // Refresh subscription status after purchase
                await refreshSubscriptionStatus();
                return { success: true };
            }

            return { success: false, error: 'Purchase failed' };
        } catch (error: any) {
            console.error('Purchase error:', error);
            return { success: false, error: error.message || 'An error occurred during purchase' };
        }
    };

    const restorePurchases = async (): Promise<{ success: boolean; error?: string }> => {
        if (!initialized) {
            return { success: false, error: 'RevenueCat not initialized' };
        }

        try {
            // Web SDK doesn't have explicit restore - just refresh customer info
            const customerInfo = await Purchases.getSharedInstance().getCustomerInfo();

            const hasActiveEntitlement = Object.keys(customerInfo.entitlements.active).length > 0;

            if (hasActiveEntitlement) {
                await refreshSubscriptionStatus();
                return { success: true };
            } else {
                return { success: false, error: 'No active purchases found' };
            }
        } catch (error: any) {
            console.error('Restore purchases error:', error);
            return { success: false, error: error.message || 'Failed to restore purchases' };
        }
    };

    const value = {
        isSubscribed,
        subscriptionStatus,
        subscriptionType,
        offerings,
        loading,
        managementURL,
        purchasePackage,
        restorePurchases,
        refreshSubscriptionStatus,
    };

    return <SubscriptionContext.Provider value={value}>{children}</SubscriptionContext.Provider>;
}

export function useSubscription() {
    const context = useContext(SubscriptionContext);
    if (context === undefined) {
        throw new Error('useSubscription must be used within a SubscriptionProvider');
    }
    return context;
}

