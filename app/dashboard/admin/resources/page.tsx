export const metadata = {
  title: "Resources - EatzHub Admin",
  description: "Documentation and resources",
}

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500">
      <div className="flex">
        <div className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Resources</h1>
            <p className="text-purple-100">Documentation, guides, and helpful resources</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* API Documentation */}
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">API Documentation</h3>
              <p className="text-gray-600 mb-4">Complete API reference and integration guides</p>
              <a href="/api/docs" className="text-teal-600 hover:text-teal-700 font-medium">
                View Documentation →
              </a>
            </div>

            {/* User Guides */}
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">User Guides</h3>
              <p className="text-gray-600 mb-4">Step-by-step guides for common tasks</p>
              <a href="/guides" className="text-teal-600 hover:text-teal-700 font-medium">
                Browse Guides →
              </a>
            </div>

            {/* Video Tutorials */}
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Video Tutorials</h3>
              <p className="text-gray-600 mb-4">Watch video tutorials and walkthroughs</p>
              <a href="/tutorials" className="text-teal-600 hover:text-teal-700 font-medium">
                Watch Videos →
              </a>
            </div>

            {/* Support Center */}
            <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Support Center</h3>
              <p className="text-gray-600 mb-4">Get help from our support team</p>
              <a href="/support" className="text-teal-600 hover:text-teal-700 font-medium">
                Contact Support →
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <a href="/changelog" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 text-center">
                <p className="font-medium">Changelog</p>
              </a>
              <a href="/api/status" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 text-center">
                <p className="font-medium">API Status</p>
              </a>
              <a href="/downloads" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 text-center">
                <p className="font-medium">Downloads</p>
              </a>
              <a href="/community" className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 text-center">
                <p className="font-medium">Community</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
