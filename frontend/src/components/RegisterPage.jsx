import { useState } from 'react';
import { authAPI } from '../services/api';
export function RegisterPage({ onRegister, onSwitchToLogin }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (password !== confirmPassword) {
            setError('Passwords do not match!');
            return;
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters long!');
            return;
        }
        setLoading(true);
        try {
            const data = await authAPI.register(name, email, password);
            onRegister(data.user);
        } catch (err) {
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };
    return (<div className="min-h-screen bg-gradient-to-br from-[#ff3a3a] via-[#ff5555] to-[#ff7070] flex items-center justify-center p-4">
      <div className="bg-white rounded-[14px] shadow-2xl w-full max-w-[425px] p-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-['Poppins:Semi_Bold',sans-serif] font-semibold text-[34px] text-black mb-2">Create Account</h1>
          <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-gray-600">Sign up for a new CRM account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Name */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
              Full Name
            </label>
            <input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} className="h-[51px] px-4 rounded-[7px] border border-gray-300 font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
              Email Address
            </label>
            <input type="email" placeholder="john@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="h-[51px] px-4 rounded-[7px] border border-gray-300 font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
              Password
            </label>
            <input type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-[51px] px-4 rounded-[7px] border border-gray-300 font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col gap-2">
            <label className="font-['Poppins:Regular',sans-serif] text-[14px] text-black">
              Confirm Password
            </label>
            <input type="password" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="h-[51px] px-4 rounded-[7px] border border-gray-300 font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 focus:outline-none focus:border-[#ff3a3a] transition-colors" required/>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-[7px] text-sm">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button type="submit" disabled={loading} className="w-full h-[51px] bg-[#ff3a3a] rounded-[10px] font-['Poppins:Medium',sans-serif] font-medium text-[17px] text-white hover:bg-[#e63333] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-[1px] bg-gray-300"/>
          <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-gray-500">OR</p>
          <div className="flex-1 h-[1px] bg-gray-300"/>
        </div>

        {/* Switch to Login */}
        <div className="text-center">
          <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-gray-600">
            Already have an account?{' '}
            <button onClick={onSwitchToLogin} className="text-[#ff3a3a] font-medium hover:underline">
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>);
}

