export const metadata = {
  title: "System Settings - EatzHub Admin",
  description: "System configuration and settings",
}

export default function SystemPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-500 to-blue-500">
      <div className="flex">
        {/* Sidebar would be in layout */}
        <div className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">System Settings</h1>
            <p className="text-purple-100">Configure system-wide settings and preferences</p>
          </div>

          <div className="grid gap-6">
            {/* Platform Settings */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Platform Settings</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">Maintenance Mode</h3>
                    <p className="text-sm text-gray-600">Temporarily disable the platform</p>
                  </div>
                  <button className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">Disabled</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">New Restaurant Signups</h3>
                    <p className="text-sm text-gray-600">Allow new restaurants to register</p>
                  </div>
                  <button className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600">Enabled</button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h3 className="font-medium">Driver Applications</h3>
                    <p className="text-sm text-gray-600">Accept new driver applications</p>
                  </div>
                  <button className="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600">Enabled</button>
                </div>
              </div>
            </div>

            {/* Commission Settings */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Commission Settings</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Base Commission (%)</label>
                    <input type="number" defaultValue="12" className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Max Commission (%)</label>
                    <input type="number" defaultValue="18" className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Delivery Fee ($)</label>
                    <input
                      type="number"
                      defaultValue="2.99"
                      step="0.01"
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Service Fee ($)</label>
                    <input
                      type="number"
                      defaultValue="1.99"
                      step="0.01"
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                </div>
                <button className="px-6 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600">Save Changes</button>
              </div>
            </div>

            {/* System Information */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-4">System Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Version</p>
                  <p className="text-lg font-semibold">3.6.0</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Environment</p>
                  <p className="text-lg font-semibold">Production</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Database Status</p>
                  <p className="text-lg font-semibold text-green-600">Connected</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">Last Backup</p>
                  <p className="text-lg font-semibold">2 hours ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
