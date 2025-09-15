const Guidelines = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 mt-28">
      {/* Page Title */}
      <h1 className="text-4xl font-bold text-center text-gray-900 mb-6">
        Website Usage Guidelines
      </h1>
      <p className="text-center text-gray-600 mb-8">
        Please follow these guidelines to ensure a positive experience for all
        users.
      </p>

      {/* Guidelines Sections */}
      <div className="space-y-6">
        {/* Account & Profile */}
        <div className="bg-gray-100 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            1. Account & Profile
          </h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>Use your real name and professional details.</li>
            <li>Keep your profile updated with accurate information.</li>
            <li>Do not share your login credentials with others.</li>
          </ul>
        </div>

        {/* Posting & Engagement */}
        <div className="bg-gray-100 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            2. Posting & Engagement
          </h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>Respect all members and engage in positive discussions.</li>
            <li>
              Avoid spamming, self-promotion, or posting irrelevant content.
            </li>
            <li>
              Do not post offensive, misleading, or inappropriate material.
            </li>
          </ul>
        </div>

        {/* Privacy & Security */}
        <div className="bg-gray-100 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            3. Privacy & Security
          </h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>Do not share sensitive personal information publicly.</li>
            <li>
              Report suspicious activities or abusive behavior immediately.
            </li>
            <li>Ensure your interactions follow community guidelines.</li>
          </ul>
        </div>

        {/* Alumni Interaction */}
        <div className="bg-gray-100 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            4. Alumni Interaction
          </h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>Respect alumni time and expertise.</li>
            <li>
              Ask meaningful questions and maintain professional behavior.
            </li>
            <li>Use mentorship requests appropriately.</li>
          </ul>
        </div>
      </div>

      {/* Final Message */}
      <p className="text-center text-gray-600 mt-8">
        By using this platform, you agree to follow these guidelines. Failure to
        comply may result in account suspension.
      </p>
    </div>
  );
};

export default Guidelines;
