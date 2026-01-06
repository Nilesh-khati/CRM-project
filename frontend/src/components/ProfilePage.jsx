import { useState, useEffect } from 'react';
import { userAPI } from '../services/api';

export function ProfilePage({ user, setUser }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState(user);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        setEditData(user);
    }, [user]);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setEditData({ ...editData, profileImage: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        try {
            setLoading(true);
            setError('');
            // Combine firstName and lastName into name
            const name = `${editData.firstName} ${editData.lastName}`.trim();
            const profileData = {
                name,
                email: editData.email,
                phone: editData.phone,
                company: editData.company,
                position: editData.position,
            };
            const updatedUser = await userAPI.updateProfile(profileData);
            // Split name back into firstName and lastName
            const nameParts = (updatedUser.name || '').split(' ');
            setUser({
                firstName: nameParts[0] || '',
                lastName: nameParts.slice(1).join(' ') || '',
                email: updatedUser.email || '',
                phone: updatedUser.phone || '',
                company: updatedUser.company || '',
                position: updatedUser.position || '',
                profileImage: updatedUser.profileImage || null
            });
            setIsEditing(false);
        } catch (err) {
            setError(err.message || 'Failed to update profile');
            console.error('Error updating profile:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setEditData(user);
        setIsEditing(false);
    };

    const getInitials = () => {
        if (!user.firstName && !user.lastName) return 'U';
        const firstInitial = user.firstName.charAt(0).toUpperCase() || '';
        const lastInitial = user.lastName.charAt(0).toUpperCase() || '';
        return `${firstInitial}${lastInitial}` || 'U';
    };

    return (
        <div className="flex flex-col gap-[30px]">
            {/* Header */}
            <div className="flex flex-col gap-[7px]">
                <h1 className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[27px] lg:text-[34px] text-black">Profile</h1>
                <p className="font-['Inter:Medium',sans-serif] font-medium text-[#6e6e77] text-[15px]">Manage your account information</p>
            </div>

            {/* Profile Card */}
            <div className="bg-white border-2 border-zinc-200 rounded-[14px] p-[26px] lg:p-[40px]">
                {/* Profile Image Section */}
                <div className="flex flex-col items-center gap-[20px] mb-[40px]">
                    <div className="relative">
                        {user.profileImage ? (
                            <img
                                src={user.profileImage}
                                alt="Profile"
                                className="rounded-full size-[120px] object-cover border-2 border-zinc-200"
                            />
                        ) : (
                            <div className="rounded-full size-[120px] bg-[#ff3a3a] border-2 border-zinc-200 flex items-center justify-center">
                                <span className="font-['Inter:Bold',sans-serif] font-bold text-[48px] text-white">
                                    {getInitials()}
                                </span>
                            </div>
                        )}
                        {isEditing && (
                            <label className="absolute bottom-0 right-0 bg-[#ff3a3a] rounded-full p-[10px] cursor-pointer hover:bg-[#e63333] transition-colors">
                                <svg className="w-[20px] h-[20px]" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleImageUpload}
                                />
                            </label>
                        )}
                    </div>
                    {!isEditing && user.firstName && user.lastName && (
                        <div className="text-center">
                            <h2 className="font-['Inter:Bold',sans-serif] font-bold text-[24px] text-black">
                                {user.firstName} {user.lastName}
                            </h2>
                            {user.position && (
                                <p className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-[#6e6e77]">
                                    {user.position}
                                </p>
                            )}
                        </div>
                    )}
                </div>

                {/* Error Message */}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-[7px] text-sm mb-4">
                    {error}
                    <button onClick={() => setError('')} className="ml-2 text-red-800 hover:text-red-900">×</button>
                </div>
            )}

            {/* Profile Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px] mb-[30px]">
                    {/* First Name */}
                    <div className="flex flex-col gap-[8px]">
                        <label className="font-['Inter:Medium',sans-serif] font-medium text-[15px] text-[#2c2c2c]">
                            First Name
                        </label>
                        {isEditing ? (
                            <input
                                type="text"
                                value={editData.firstName}
                                onChange={(e) => setEditData({ ...editData, firstName: e.target.value })}
                                className="bg-white border border-zinc-200 rounded-[7px] px-[14px] py-[10px] font-['Inter:Regular',sans-serif] text-[15px] text-black outline-none focus:border-[#ff3a3a] transition-colors"
                                placeholder="Enter first name"
                            />
                        ) : (
                            <p className="font-['Inter:Regular',sans-serif] text-[15px] text-[#6e6e77] bg-[#fbfbfb] rounded-[7px] px-[14px] py-[10px]">
                                {user.firstName || 'Not set'}
                            </p>
                        )}
                    </div>

                    {/* Last Name */}
                    <div className="flex flex-col gap-[8px]">
                        <label className="font-['Inter:Medium',sans-serif] font-medium text-[15px] text-[#2c2c2c]">
                            Last Name
                        </label>
                        {isEditing ? (
                            <input
                                type="text"
                                value={editData.lastName}
                                onChange={(e) => setEditData({ ...editData, lastName: e.target.value })}
                                className="bg-white border border-zinc-200 rounded-[7px] px-[14px] py-[10px] font-['Inter:Regular',sans-serif] text-[15px] text-black outline-none focus:border-[#ff3a3a] transition-colors"
                                placeholder="Enter last name"
                            />
                        ) : (
                            <p className="font-['Inter:Regular',sans-serif] text-[15px] text-[#6e6e77] bg-[#fbfbfb] rounded-[7px] px-[14px] py-[10px]">
                                {user.lastName || 'Not set'}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-[8px]">
                        <label className="font-['Inter:Medium',sans-serif] font-medium text-[15px] text-[#2c2c2c]">
                            Email
                        </label>
                        {isEditing ? (
                            <input
                                type="email"
                                value={editData.email}
                                onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                                className="bg-white border border-zinc-200 rounded-[7px] px-[14px] py-[10px] font-['Inter:Regular',sans-serif] text-[15px] text-black outline-none focus:border-[#ff3a3a] transition-colors"
                                placeholder="Enter email"
                            />
                        ) : (
                            <p className="font-['Inter:Regular',sans-serif] text-[15px] text-[#6e6e77] bg-[#fbfbfb] rounded-[7px] px-[14px] py-[10px]">
                                {user.email || 'Not set'}
                            </p>
                        )}
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-[8px]">
                        <label className="font-['Inter:Medium',sans-serif] font-medium text-[15px] text-[#2c2c2c]">
                            Phone
                        </label>
                        {isEditing ? (
                            <input
                                type="tel"
                                value={editData.phone}
                                onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                                className="bg-white border border-zinc-200 rounded-[7px] px-[14px] py-[10px] font-['Inter:Regular',sans-serif] text-[15px] text-black outline-none focus:border-[#ff3a3a] transition-colors"
                                placeholder="Enter phone number"
                            />
                        ) : (
                            <p className="font-['Inter:Regular',sans-serif] text-[15px] text-[#6e6e77] bg-[#fbfbfb] rounded-[7px] px-[14px] py-[10px]">
                                {user.phone || 'Not set'}
                            </p>
                        )}
                    </div>

                    {/* Company */}
                    <div className="flex flex-col gap-[8px]">
                        <label className="font-['Inter:Medium',sans-serif] font-medium text-[15px] text-[#2c2c2c]">
                            Company
                        </label>
                        {isEditing ? (
                            <input
                                type="text"
                                value={editData.company}
                                onChange={(e) => setEditData({ ...editData, company: e.target.value })}
                                className="bg-white border border-zinc-200 rounded-[7px] px-[14px] py-[10px] font-['Inter:Regular',sans-serif] text-[15px] text-black outline-none focus:border-[#ff3a3a] transition-colors"
                                placeholder="Enter company name"
                            />
                        ) : (
                            <p className="font-['Inter:Regular',sans-serif] text-[15px] text-[#6e6e77] bg-[#fbfbfb] rounded-[7px] px-[14px] py-[10px]">
                                {user.company || 'Not set'}
                            </p>
                        )}
                    </div>

                    {/* Position */}
                    <div className="flex flex-col gap-[8px]">
                        <label className="font-['Inter:Medium',sans-serif] font-medium text-[15px] text-[#2c2c2c]">
                            Position
                        </label>
                        {isEditing ? (
                            <input
                                type="text"
                                value={editData.position}
                                onChange={(e) => setEditData({ ...editData, position: e.target.value })}
                                className="bg-white border border-zinc-200 rounded-[7px] px-[14px] py-[10px] font-['Inter:Regular',sans-serif] text-[15px] text-black outline-none focus:border-[#ff3a3a] transition-colors"
                                placeholder="Enter position"
                            />
                        ) : (
                            <p className="font-['Inter:Regular',sans-serif] text-[15px] text-[#6e6e77] bg-[#fbfbfb] rounded-[7px] px-[14px] py-[10px]">
                                {user.position || 'Not set'}
                            </p>
                        )}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-[12px]">
                    {isEditing ? (
                        <>
                            <button
                                onClick={handleCancel}
                                className="bg-white border-2 border-zinc-200 px-[24px] py-[10px] rounded-[7px] hover:bg-gray-50 transition-colors"
                            >
                                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[15px] text-[#2c2c2c]">Cancel</p>
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={loading}
                                className="bg-[#ff3a3a] px-[24px] py-[10px] rounded-[7px] hover:bg-[#e63333] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[15px] text-white">
                                    {loading ? 'Saving...' : 'Save Changes'}
                                </p>
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="bg-[#ff3a3a] px-[24px] py-[10px] rounded-[7px] hover:bg-[#e63333] transition-colors"
                        >
                            <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[15px] text-white">Edit Profile</p>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

