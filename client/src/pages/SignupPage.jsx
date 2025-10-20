import { useState, memo } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';
import { fetchAPI } from '../api/api';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Sparkles, ArrowRight, Eye, EyeOff } from 'lucide-react';

const SignupPage = memo(({ showToast }) => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const startResendCooldown = () => {
    setResendTimer(60);
    const interval = setInterval(() => {
      setResendTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetchAPI('/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, username, email, password }),
      });
      showToast('OTP sent to email ✅', 'success');
      setShowOtpInput(true);
      startResendCooldown();
    } catch (err) {
      showToast(err.message || 'Signup failed ❌', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp) return showToast('Enter OTP', 'error');
    setLoading(true);
    try {
      await fetchAPI('/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      showToast('Signup successful! 🎉', 'success');
      navigate('/login');
    } catch (err) {
      showToast(err.message || 'OTP verification failed ❌', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setLoading(true);
    try {
      await fetchAPI('/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      showToast('OTP resent successfully ✅', 'success');
      startResendCooldown();
    } catch (err) {
      showToast(err.message || 'Failed to resend OTP ❌', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 relative overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute -bottom-8 left-1/3 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Floating Sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 animate-float" style={{ animationDelay: '0s', animationDuration: '6s' }}>
          <Sparkles className="w-6 h-6 text-purple-300 opacity-40" />
        </div>
        <div className="absolute top-1/3 right-1/4 animate-float" style={{ animationDelay: '2s', animationDuration: '7s' }}>
          <Sparkles className="w-8 h-8 text-pink-300 opacity-30" />
        </div>
        <div className="absolute bottom-1/4 left-1/3 animate-float" style={{ animationDelay: '1s', animationDuration: '8s' }}>
          <Sparkles className="w-5 h-5 text-orange-300 opacity-40" />
        </div>
      </div>

      {/* Signup Card */}
      <div className="relative z-10 bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md animate-fade-in-up">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full -mr-16 -mt-16 opacity-30"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-orange-200 to-pink-200 rounded-full -ml-12 -mb-12 opacity-30"></div>

        <h2 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
          Create Account
        </h2>
        <p className="text-center text-gray-500 mb-8">Signup to access your blog gallery</p>

        <form className="space-y-5">
          {!showOtpInput ? (
            <>
              <Input placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
              <Input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
              <Input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
              
              <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <Lock className="w-5 h-5" />
                </div>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="pl-11 pr-12 py-3 w-full border-2 border-gray-200 rounded-xl focus:border-purple-400 focus:ring-2 focus:ring-purple-200 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              <Button onClick={handleSignup} disabled={loading} className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                {loading ? 'Sending OTP...' : 'Signup'}
              </Button>
            </>
          ) : (
            <>
              <Input placeholder="Enter OTP" value={otp} onChange={e => setOtp(e.target.value)} />
              <Button onClick={handleVerifyOtp} disabled={loading} className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg flex items-center justify-center gap-2">
                {loading ? 'Verifying...' : 'Verify OTP'}
              </Button>
              <Button onClick={handleResendOtp} disabled={resendTimer > 0} className="w-full mt-2">
                {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP'}
              </Button>
            </>
          )}
        </form>

        {!showOtpInput && (
          <p onClick={() => navigate('/login')} className="text-center text-blue-500 mt-4 cursor-pointer">
            Already have an account? Login
          </p>
        )}
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out; }
      `}</style>
    </div>
  );
});

export default SignupPage;
