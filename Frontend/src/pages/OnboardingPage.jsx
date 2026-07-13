import React, { useState } from 'react'
import useAuthUser from '../hooks/useAuthUser'
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { completeOnboarding } from '../lib/api.js';
import { CameraIcon, LoaderIcon, MapPin, ShipWheelIcon, ShuffleIcon } from 'lucide-react';
import { LANGUAGES } from '../constants/index.js';
import { useNavigate } from 'react-router';

const OnBoardingPage = () => {

  const { authUser } = useAuthUser();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [formState, setFormState] = useState({
    fullName: authUser?.fullName || "",
    bio: authUser?.bio || "",
    nativeLanguage: authUser?.nativeLanguage || "",
    learningLanguage: authUser?.learningLanguage || "",
    learningProficiency: authUser?.learningProficiency || "Beginner",
    location: authUser?.location || "",
    profilePic: authUser?.profilePic || "",
  });


  const { mutate: onboardingMutation, isPending } = useMutation({
    mutationFn: completeOnboarding,
    onSuccess: async () => {
      toast.success("Profile onboarded successfully");
      await queryClient.invalidateQueries({ queryKey: ['authUser'] }); // wait for auth user to update
      navigate('/');
    },
    onError: (error) => {
      toast.error(`${error.response.data.message}`);
    }
  });


  const handleRandomAvatar = () => {
    const idx = Math.floor(Math.random() * 10000) + 1;
    const name = formState.fullName || "User";
    const randomAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&nocache=${idx}`;

    setFormState({ ...formState, profilePic: randomAvatar });
    toast.success("Random profile picture generated!");
  }


  const handleSubmit = (e) => {
    e.preventDefault();
    onboardingMutation(formState);
  }

  return (
    <div className='min-h-screen bg-base-100 flex justify-center items-center p-4'>
      <div className='card bg-base-200 w-full max-w-3xl shadow-xl'>
        <div className='card-body p-6 sm:p-8'>
          <h1 className='text-2xl sm:text-3xl text-center font-bold mb-6'>Complete Your Profile</h1>
          <form onSubmit={handleSubmit} className='space-y-6'>

            {/* PROFILE PICTURE CONTAINER */}
            <div className='flex flex-col justify-center items-center space-y-4'>
              {/* IMAGE PREVIEW */}
              <div className='size-32 rounded-full bg-base-300 orverflow-hidden'>
                {
                  formState.profilePic ? (
                    <img src={formState.profilePic} alt="Profile Preview" className='z-10 w-full h-full object-cover' />
                  ) : (
                    <div className='flex items-center justify-center h-full'>
                      <CameraIcon className='size-12 text-base-content opacity-40' />
                    </div>
                  )
                }
              </div>
              {/* GENERATE RANDOM AVATAR BUTTON */}
              <div className='flex items-center gap-2'>
                <button type="button" onClick={handleRandomAvatar} className='btn btn-accent'>
                  <ShuffleIcon className='size-4 mr-2' />
                  Generate Random Avatar
                </button>
              </div>
            </div>
            {/* FULL NAME INPUT */}
            <div className='form-control'>
              <label className='label'>
                <span className='label-text mb-1.5'>Full Name</span>
              </label>
              <input type="text" name='fullName' value={formState.fullName}
                onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                placeholder='Your full name'
                className='input input-bordered w-full'
              />
            </div>

            {/* BIO INPUT */}
            <div className='form-control'>
              <label className='label'>
                <span className='label-text mb-1.5'>Bio</span>
              </label>
              <textarea name='bio' value={formState.bio}
                onChange={(e) => setFormState({ ...formState, bio: e.target.value })}
                placeholder='Tell others about yourself and your goals'
                className='textarea textarea-bordered w-full'
              />
            </div>

            {/* LANGUAGES */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              {/* NATIVE LANGUAGE */}
              <div className='form-control'>
                <label className='label'>
                  <span className='label-text mb-1.5'>Native Language</span>
                </label>
                <select name="nativeLanguage"
                  value={formState.nativeLanguage}
                  onChange={(e) => setFormState({ ...formState, nativeLanguage: e.target.value })}
                  className='select select-bordered w-full'
                >
                  <option value="">Select your native language</option>
                  {LANGUAGES.map((lang) => (
                    <option key={`native-${lang}`} value={lang.toLowerCase()}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
              {/* LEARNING LANGUAGE */}
              <div className='form-control'>
                <label className='label'>
                  <span className='label-text mb-1.5'>Learning Language</span>
                </label>
                <select name="learningLanguage"
                  value={formState.learningLanguage}
                  onChange={(e) => setFormState({ ...formState, learningLanguage: e.target.value })}
                  className='select select-bordered w-full'
                >
                  <option value="">Select your learning language</option>
                  {LANGUAGES.map((lang) => (
                    <option key={`learning-${lang}`} value={lang.toLowerCase()}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>

              {/* LEARNING PROFICIENCY */}
              <div className='form-control md:col-span-2'>
                <label className='label'>
                  <span className='label-text mb-0.5'>Learning Proficiency</span>
                </label>
                <div className="flex flex-wrap gap-3">
                  {["Beginner", "Intermediate", "Advanced"].map((level) => (
                    <label key={level} className={`cursor-pointer label flex gap-2 items-center px-4 py-2 rounded-xl border transition-all ${formState.learningProficiency === level ? 'bg-primary/10 border-primary text-primary font-medium' : 'bg-base-200 border-base-300 hover:border-primary/50'}`}>
                      <input 
                        type="radio" 
                        name="learningProficiency" 
                        className="radio radio-primary radio-sm hidden" 
                        value={level}
                        checked={formState.learningProficiency === level}
                        onChange={(e) => setFormState({ ...formState, learningProficiency: e.target.value })}
                      />
                      <span className="label-text flex-1 text-center">{level}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* LOCATION */}
            <div className='form-control'>
              <label className='label'>
                <span className='label-text mb-1.5'>Location</span>
              </label>
              <div className='relative'>
                <MapPin className='absolute top-1/2 transform z-10 -translate-y-1/2 left-3 size-5 text-base-content opacity-70' />
                <input type="text" name='location' value={formState.location}
                  onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                  placeholder='City, Country'
                  className='input input-bordered w-full pl-10'
                />
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button className='btn btn-primary w-full text-sx' disabled={isPending} type='submit'>
              {!isPending ? (
                <>
                  <ShipWheelIcon className='size-5 mr-2' />Complete Onboarding
                </>
              ) : (
                <>
                  <LoaderIcon className='animate-spin size-5 mr-2' />Onboarding...
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default OnBoardingPage