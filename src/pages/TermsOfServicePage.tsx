import { Helmet } from 'react-helmet';
import Footer from '../components/layout/Footer';

export default function TermsOfServicePage() {
  const siteUrl = window.location.origin;
  const pageTitle = 'Terms of Service - Go SAT Prep';
  const pageDescription = 'Read Go SAT Prep\'s terms of service to understand the rules and guidelines for using our platform.';
  const logoUrl = `${siteUrl}/logo.png`;

  const lastUpdated = 'December 2024';

  return (
    <div className="bg-white dark:bg-gray-950">
      <Helmet>
        {/* Primary Meta Tags */}
        <title>{pageTitle}</title>
        <meta name="title" content={pageTitle} />
        <meta name="description" content={pageDescription} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/terms`} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={logoUrl} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={`${siteUrl}/terms`} />
        <meta property="twitter:title" content={pageTitle} />
        <meta property="twitter:description" content={pageDescription} />
        <meta property="twitter:image" content={logoUrl} />

        <link rel="canonical" href={`${siteUrl}/terms`} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 md:pt-24">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              Terms of Service
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Please read these terms carefully before using our platform.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Last updated: {lastUpdated}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="pt-10 pb-20 md:pt-16 md:pb-28 bg-white dark:bg-gray-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
            <div className="space-y-6">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">1. Acceptance of Terms</h2>
                <p className="text-lg">
                  By accessing or using Go SAT Prep, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this platform.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">2. Use License</h2>
                <p className="text-lg mb-4">Permission is granted to temporarily use Go SAT Prep for personal, non-commercial educational purposes only. This license does not include:</p>
                <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                  <li>Modifying or copying the materials</li>
                  <li>Using the materials for any commercial purpose or public display</li>
                  <li>Attempting to decompile or reverse engineer any software</li>
                  <li>Removing any copyright or other proprietary notations</li>
                  <li>Transferring the materials to another person</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">3. User Accounts</h2>
                <p className="text-lg mb-4">To access certain features, you must create an account. You agree to:</p>
                <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain and update your account information</li>
                  <li>Maintain the security of your password and account</li>
                  <li>Accept responsibility for all activities under your account</li>
                  <li>Notify us immediately of any unauthorized use</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">4. Acceptable Use</h2>
                <p className="text-lg mb-4">You agree not to:</p>
                <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                  <li>Use the platform for any unlawful purpose</li>
                  <li>Interfere with or disrupt the platform or servers</li>
                  <li>Attempt to gain unauthorized access to any portion of the platform</li>
                  <li>Share your account credentials with others</li>
                  <li>Use automated systems to access the platform without permission</li>
                  <li>Copy, modify, or distribute content without authorization</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">5. Subscription and Payment</h2>
                <p className="text-lg mb-4">If you purchase a subscription:</p>
                <ul className="list-disc list-inside space-y-2 text-lg ml-4">
                  <li>You agree to pay all fees associated with your subscription</li>
                  <li>Subscriptions automatically renew unless cancelled</li>
                  <li>You may cancel your subscription at any time</li>
                  <li>Refunds are subject to our refund policy</li>
                  <li>Prices may change with notice</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">6. Intellectual Property</h2>
                <p className="text-lg">
                  All content, features, and functionality on Go SAT Prep, including but not limited to text, graphics, logos, images, and software, are owned by Go SAT Prep or its licensors and are protected by copyright, trademark, and other intellectual property laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">7. Disclaimer</h2>
                <p className="text-lg">
                  The materials on Go SAT Prep are provided "as is." Go SAT Prep makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties, including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">8. Limitations of Liability</h2>
                <p className="text-lg">
                  In no event shall Go SAT Prep or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Go SAT Prep, even if Go SAT Prep or an authorized representative has been notified orally or in writing of the possibility of such damage.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">9. Accuracy of Materials</h2>
                <p className="text-lg">
                  The materials appearing on Go SAT Prep could include technical, typographical, or photographic errors. Go SAT Prep does not warrant that any of the materials on its platform are accurate, complete, or current. We may make changes to the materials at any time without notice.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">10. Termination</h2>
                <p className="text-lg">
                  We may terminate or suspend your account and access to the platform immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms of Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">11. Changes to Terms</h2>
                <p className="text-lg">
                  We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">12. Contact Information</h2>
                <p className="text-lg">
                  If you have any questions about these Terms of Service, please contact us at{' '}
                  <a
                    href="mailto:hello@gosatprep.com"
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    hello@gosatprep.com
                  </a>
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

