export default function Footer(){
    return (
        <footer className="w-full bg-blue-100/40 border-t mt-8">
            <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-gray-700">
                <div>
                    <h4 className="font-semibold text-gray-900 mb-2">NEXUS</h4>
                    <p className="text-gray-600">Simple e-commerce demo site. Find great products at fair prices.</p>
                </div>

                <div>
                    <h5 className="font-medium text-gray-900 mb-2">Explore</h5>
                    <ul className="space-y-1">
                        <li>All</li>
                        <li>Electronics</li>
                        <li>Furniture</li>
                    </ul>
                </div>

                <div>
                    <h5 className="font-medium text-gray-900 mb-2">Support</h5>
                    <ul className="space-y-1">
                        <li>Help Center</li>
                        <li>Contact</li>
                        <li>Privacy</li>
                    </ul>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-4 border-t text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center">
                <span>© {new Date().getFullYear()} NEXUS. All rights reserved.</span>
                <span className="mt-2 sm:mt-0">Built with ❤️ — demo</span>
            </div>
        </footer>
    );
}