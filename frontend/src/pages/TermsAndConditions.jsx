import { Link } from "react-router-dom";

const sections = [
    {
        title: "1. About Hamro Sahar",
        body: "Hamro Sahar is an academic community project for demonstrating local civic issue reporting in Kathmandu Valley. It is not operated by, endorsed by, or officially connected to a municipality, ward office, or any government agency. Submitting a report through this website does not create an official complaint or guarantee that a repair will be carried out.",
    },
    {
        title: "2. Your account",
        body: "You must provide a name and a valid email address when registering and keep your sign-in details secure. Public registration creates a Citizen account. Ward Admin access is assigned separately by the project team and must not be obtained by misrepresenting your role.",
    },
    {
        title: "3. Responsible reports",
        body: "Only submit reports that describe a genuine local issue and provide a reasonably accurate location. Do not submit false, duplicate, abusive, threatening, discriminatory, misleading, or unlawful material. Do not use the service to harass another person or to publish private information.",
    },
    {
        title: "4. Location and photographs",
        body: "A report may include a map location and descriptive information. Check the selected pin before submitting. Do not knowingly include identifiable faces, vehicle registration details, private addresses, or other personal information in report images or descriptions. You may attach an optional JPEG, PNG or WebP photograph (up to 4 MB) to help explain the reported issue. Avoid uploading identifiable faces, vehicle registration details, private addresses or other personal information.",
    },
    {
        title: "5. Report visibility and status",
        body: "Reports may be displayed to other visitors so the community can understand local issues. Report statuses such as Pending, In Progress, and Resolved are application records. They are not official confirmation from a ward office and may not reflect the latest on-site condition.",
    },
    {
        title: "6. Appropriate use and moderation",
        body: "You agree not to attempt to disrupt, damage, reverse engineer, overload, or gain unauthorised access to the application or its data. The project team may restrict access to content or accounts that appear to misuse the service. Some moderation and reporting tools described in the project proposal are planned for later development and may not yet be available.",
    },
    {
        title: "7. Availability and project limitations",
        body: "This is a student development project provided for learning and demonstration. Features may change, be unavailable, or contain errors. Do not rely on Hamro Sahar for emergencies, urgent public safety matters, official complaints, or time-critical government services. Contact the appropriate authorities directly for those matters.",
    },
    {
        title: "8. Changes to these terms",
        body: "These terms may be updated as the academic project develops. Continued use after an updated version is published means you acknowledge the revised project rules. These terms are project-use guidance, not a substitute for legal advice or an official privacy policy.",
    },
];

export default function TermsAndConditions() {
    return (
        <main className="terms-page">
            <header className="terms-hero">
                <span className="eyebrow">Hamro Sahar · Project information</span>
                <h1>Terms and Conditions</h1>
                <p>Please read these project-use rules before creating an account or submitting a community report.</p>
            </header>

            <div className="terms-content">
                <div className="terms-notice">
                    <strong>Student project notice</strong>
                    <p>Hamro Sahar is a demonstration platform and is not an official government reporting channel.</p>
                </div>

                {sections.map((section) => (
                    <section className="terms-section" key={section.title}>
                        <h2>{section.title}</h2>
                        <p>{section.body}</p>
                    </section>
                ))}

                <div className="terms-actions">
                    <Link className="button button--outline" to="/register">Back to registration</Link>
                    <Link className="text-link" to="/">Return to home →</Link>
                </div>
            </div>
        </main>
    );
}
