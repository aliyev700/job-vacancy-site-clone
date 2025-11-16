
import { Briefcase } from "lucide-react";




const Header = () => {
  return (
    <div className="bg-white py-4  shadow-lg">
    
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Briefcase className="w-6 h-6 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">JobBoardly X</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Home</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">About</a>
              <div className="relative group">
                <button className="text-gray-700 hover:text-gray-900 font-medium flex items-center">
                  Pages
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Blog</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Contact</a>
              <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">Cart(0)</a>
            </div>

            <div className="flex items-center space-x-4">
              <button className="flex items-center border px-6 py-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-200 font-medium">
                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Login
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center">
                <Briefcase className="w-4 h-4 mr-2" />
                Post a job
              </button>
            </div>
          </div>
        </div>
  
      
    </div>
  )
}

export default Header
