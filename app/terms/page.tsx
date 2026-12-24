import Layout from "@/components/layout/Layout";

export default function TermsOfService() {
    return (
        <Layout>
            <div className="container-custom py-32">
                <h1 className="heading-lg mb-8">Terms of Service</h1>
                <div className="prose prose-blue dark:prose-invert max-w-none text-muted-foreground">
                    <p className="mb-4">Last Updated: January 2025</p>
                    <p className="mb-6">By using Acmevoice' services, you agree to the following terms and conditions. Please read them carefully.</p>

                    <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Acceptance of Terms</h2>
                    <p className="mb-4">By accessing or using our services, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>

                    <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">2. Use of Service</h2>
                    <p className="mb-4">You agree to use our voice AI services only for lawful purposes and in accordance with these terms. Any unauthorized use of our services is strictly prohibited.</p>

                    <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">3. Intellectual Property</h2>
                    <p className="mb-4">All content and technology related to our services are the property of Acmevoice and are protected by intellectual property laws.</p>

                    <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">4. Limitation of Liability</h2>
                    <p className="mb-4">Acmevoice shall not be liable for any direct, indirect, incidental, or consequential damages arising out of your use of our services.</p>

                    <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">5. Contact Us</h2>
                    <p className="mb-4">If you have any questions about these Terms of Service, please contact us at user@example.com.</p>
                </div>
            </div>
        </Layout>
    );
}
