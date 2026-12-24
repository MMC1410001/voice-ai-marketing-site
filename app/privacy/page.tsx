import Layout from "@/components/layout/Layout";

export default function PrivacyPolicy() {
    return (
        <Layout>
            <div className="container-custom py-32">
                <h1 className="heading-lg mb-8">Privacy Policy</h1>
                <div className="prose prose-blue dark:prose-invert max-w-none text-muted-foreground">
                    <p className="mb-4">Last Updated: January 2025</p>
                    <p className="mb-6">At Acmevoice, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our services.</p>

                    <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Data Collection</h2>
                    <p className="mb-4">We collect information that you provide to us directly, such as when you create an account, use our voice AI services, or contact our support team.</p>

                    <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">2. Use of Information</h2>
                    <p className="mb-4">We use the information we collect to provide, maintain, and improve our services, develop new features, and protect Acmevoice and our users.</p>

                    <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">3. Data Security</h2>
                    <p className="mb-4">We implement industry-standard security measures to protect your data. We are currently in the process of achieving SOC 2 and ISO certifications to further demonstrate our commitment to security.</p>

                    <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">4. Contact Us</h2>
                    <p className="mb-4">If you have any questions about this Privacy Policy, please contact us at user@example.com.</p>
                </div>
            </div>
        </Layout>
    );
}
