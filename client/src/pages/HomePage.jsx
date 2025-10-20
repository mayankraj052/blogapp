import { memo } from 'react';
import { Camera, Image, ArrowRight, Sparkles, Star, Heart, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const HomePage = memo(() => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Animated Background Blurs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-32 right-1/4 w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Floating Icons Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 animate-float" style={{ animationDelay: '0s', animationDuration: '6s' }}>
          <Star className="w-8 h-8 text-purple-300 opacity-40" />
        </div>
        <div className="absolute top-1/3 right-1/4 animate-float" style={{ animationDelay: '2s', animationDuration: '7s' }}>
          <Heart className="w-10 h-10 text-pink-300 opacity-30" />
        </div>
        <div className="absolute bottom-1/4 left-1/3 animate-float" style={{ animationDelay: '1s', animationDuration: '8s' }}>
          <Zap className="w-6 h-6 text-orange-300 opacity-40" />
        </div>
        <div className="absolute top-1/2 right-1/3 animate-float" style={{ animationDelay: '3s', animationDuration: '6s' }}>
          <Sparkles className="w-7 h-7 text-purple-300 opacity-35" />
        </div>
        <div className="absolute bottom-1/3 right-1/4 animate-float" style={{ animationDelay: '1.5s', animationDuration: '7s' }}>
          <Camera className="w-8 h-8 text-pink-300 opacity-30" />
        </div>
        <div className="absolute top-2/3 left-1/4 animate-float" style={{ animationDelay: '2.5s', animationDuration: '6.5s' }}>
          <Image className="w-7 h-7 text-orange-300 opacity-35" />
        </div>
      </div>

      {/* Animated Gradient Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-slide-right"></div>
        <div className="absolute top-1/4 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent animate-slide-left" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-orange-500 to-transparent animate-slide-right" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-3/4 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-slide-left" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col justify-center items-center px-4">
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-4 shadow-sm hover:shadow-md transition-shadow animate-bounce-slow">
            <Sparkles className="w-4 h-4 text-purple-600 animate-spin-slow" />
            <span className="text-sm font-medium text-gray-700">Your Blog Gallery</span>
          </div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4 animate-gradient-x">
            Welcome Back!
          </h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Capture, organize, and explore your precious moments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
          <div 
            onClick={() => isAuthenticated ? navigate('/upload') : navigate('/login')}
            className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-2 animate-fade-in-up overflow-hidden"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-200 rounded-full -mr-16 -mt-16 opacity-20 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-pink-200 rounded-full -ml-12 -mb-12 opacity-20 group-hover:scale-150 transition-transform duration-500"></div>
            
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Upload Blog</h3>
              <p className="text-gray-600 mb-6">
                {isAuthenticated ? 'Add new blogs to your collection' : 'Login to upload blogs'}
              </p>
              <div className="flex items-center text-purple-600 font-medium group-hover:gap-3 gap-2 transition-all">
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          <div 
            onClick={() => navigate('/gallery')}
            className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-2 animate-fade-in-up overflow-hidden"
            style={{ animationDelay: '0.4s' }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-orange-500 rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <div className="absolute top-0 left-0 w-32 h-32 bg-pink-200 rounded-full -ml-16 -mt-16 opacity-20 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-orange-200 rounded-full -mr-12 -mb-12 opacity-20 group-hover:scale-150 transition-transform duration-500"></div>
            
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg">
                <Image className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">View Gallery</h3>
              <p className="text-gray-600 mb-6">
                Browse through blog collections
              </p>
              <div className="flex items-center text-pink-600 font-medium group-hover:gap-3 gap-2 transition-all">
                <span>Explore Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-3 gap-6 w-full max-w-2xl animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-2xl">
            <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">500+</div>
            <div className="text-sm text-gray-600 mt-1">Blogs Shared</div>
          </div>
          <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-2xl">
            <div className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">1.2K</div>
            <div className="text-sm text-gray-600 mt-1">Active Users</div>
          </div>
          <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-2xl">
            <div className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-purple-600 bg-clip-text text-transparent">99%</div>
            <div className="text-sm text-gray-600 mt-1">Satisfaction</div>
          </div>
        </div>
      </div>

      <style >{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(10deg);
          }
        }

        @keyframes slide-right {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes slide-left {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-slide-right {
          animation: slide-right 8s linear infinite;
        }

        .animate-slide-left {
          animation: slide-left 8s linear infinite;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out both;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
});

export default HomePage;