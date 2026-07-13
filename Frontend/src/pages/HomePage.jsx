import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import {Link} from "react-router";
import { getOutgoingFriendReqs, getRecommendedUsers, getUserFriends, sendFriendRequest } from '../lib/api.js';
import { CheckCircleIcon, MapPinIcon, UserPlusIcon, UsersIcon, SearchIcon } from "lucide-react";
import useAuthUser from '../hooks/useAuthUser.js';


import { LANGUAGE_TO_FLAG } from '../constants/index.js';
import { capitialize } from '../lib/utils.js';

const HomePage = () => {

  const queryClient=useQueryClient();
  const { authUser } = useAuthUser();
  const [outgoingRequestsIds,setOutgoingRequestsIds]=useState(new Set());
  const [searchQuery, setSearchQuery] = useState("");

  const {data:friends=[],isLoading:loadingFriends}=useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  const {data:recommendedUsers=[],isLoading:loadingUsers}=useQuery({
    queryKey: ["users"],
    queryFn: getRecommendedUsers,
  });

  const {data:outgoingFriendReqs}=useQuery({
    queryKey: ["outgoingFriendReqs"],
    queryFn: getOutgoingFriendReqs,
  });

  const {mutate:sendRequestMutation,isPending}=useMutation({
    mutationFn: sendFriendRequest,
    onSuccess:()=>queryClient.invalidateQueries({queryKey:["outgoingFriendReqs"]})
  });

  useEffect(() => {
    const outgoingIds = new Set();
    if (outgoingFriendReqs && outgoingFriendReqs.length > 0) {
      outgoingFriendReqs.forEach((req) => {
        outgoingIds.add(req.recipient._id);
      });
      setOutgoingRequestsIds(outgoingIds);
    }
  }, [outgoingFriendReqs]);

  const filteredUsers = recommendedUsers.filter(user =>
    user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.nativeLanguage.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.learningLanguage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className='p-4 sm:p-6 lg:p-8 min-h-screen bg-base-100'>
      <div className='container mx-auto max-w-6xl space-y-12'>
        {/* Your Friends Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-base-200 p-6 rounded-2xl shadow-sm border border-base-300">
          <div className="flex-1">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <UsersIcon className="size-6" />
              </div>
              Your Friends
              {!loadingFriends && <span className="badge badge-primary">{friends.length}</span>}
            </h2>
            <p className="opacity-70 mt-2 text-sm">
              Manage your incoming and outgoing friend requests.
            </p>
          </div>
          <Link to="/notifications" className="btn btn-primary rounded-full px-6 shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5">
            <UsersIcon className="mr-2 size-4" />
            Friend Requests
          </Link>
        </div>


        <section>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-base-200 p-6 rounded-2xl shadow-sm border border-base-300 mb-8">
            <div className="flex-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-3">
                <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                  <UserPlusIcon className="size-6" />
                </div>
                Meet New Learners
              </h2>
              <p className="opacity-70 mt-2 text-sm sm:text-base">
                Discover perfect language exchange partners based on your profile
              </p>
            </div>
            
            <div className="w-full sm:w-auto relative group">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-base-content opacity-40 group-focus-within:text-primary transition-colors" />
              <input
                type="text"
                placeholder="Search by name or language..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input input-bordered w-full sm:w-80 pl-11 h-12 rounded-full bg-base-100 hover:border-primary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
              />
            </div>
          </div>

          {loadingUsers ? (
            <div className='flex justify-center py-12'>
              <span className='loading loading-spinner loading-lg'/>
            </div>
          ) : recommendedUsers.length===0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-base-200 rounded-3xl border border-base-300 border-dashed">
              <div className="p-4 bg-base-300 rounded-full mb-4">
                <UserPlusIcon className="size-12 text-base-content opacity-50" />
              </div>
              <h3 className="text-2xl font-bold mb-2">No recommendations</h3>
              <p className="opacity-70 max-w-md">
                Check back later for new language partners!
              </p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center bg-base-200 rounded-3xl mb-8">
              <SearchIcon className="size-16 text-base-content opacity-30 mb-4" />
              <h3 className="text-xl font-bold mb-2">No matches found</h3>
              <p className="opacity-70">
                We couldn't find anyone matching "{searchQuery}".
              </p>
              <button
                className="btn btn-outline btn-sm mt-6 rounded-full px-6"
                onClick={() => setSearchQuery("")}
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
              {filteredUsers.map((user) => {
                const hasRequestBeenSent = outgoingRequestsIds.has(user._id);

                const isPerfectMatch = 
                  user.nativeLanguage?.toLowerCase() === authUser?.learningLanguage?.toLowerCase() &&
                  user.learningLanguage?.toLowerCase() === authUser?.nativeLanguage?.toLowerCase();
                
                const isPartialMatch = 
                  !isPerfectMatch && (
                    user.nativeLanguage?.toLowerCase() === authUser?.learningLanguage?.toLowerCase() ||
                    user.learningLanguage?.toLowerCase() === authUser?.nativeLanguage?.toLowerCase()
                  );

                return (
                  <div
                    key={user._id}
                    className="card bg-base-200 hover:shadow-xl transition-all duration-300 relative overflow-hidden transform hover:-translate-y-1.5"
                  >
                    {isPerfectMatch && (
                      <div className="absolute top-3 right-3 badge badge-success gap-1 shadow-sm font-bold opacity-90 text-white border-0 z-10">
                        <span className="text-xs">100% Match</span>
                        🔥
                      </div>
                    )}
                    {isPartialMatch && (
                      <div className="absolute top-3 right-3 badge badge-warning gap-1 shadow-sm font-semibold opacity-90 z-10 text-xs border-0">
                        Good Match ✨
                      </div>
                    )}
                    <div className="card-body p-5 space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="avatar size-16 rounded-full">
                          <img 
                            src={user.profilePic?.includes('avatar.iran.liara.run') || !user.profilePic ? `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName)}&background=random` : user.profilePic} 
                            alt={user.fullName} 
                          />
                        </div>

                        <div>
                          <h3 className="font-semibold text-lg">{user.fullName}</h3>
                          {user.location && (
                            <div className="flex items-center text-xs opacity-70 mt-1">
                              <MapPinIcon className="size-3 mr-1" />
                              {user.location}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Languages with flags */}
                      <div className="flex flex-wrap gap-1.5">
                        <span className="badge badge-secondary">
                          {getLanguageFlag(user.nativeLanguage)}
                          Native: {capitialize(user.nativeLanguage)}
                        </span>
                        <span className="badge badge-outline">
                          {getLanguageFlag(user.learningLanguage)}
                          Learning: {capitialize(user.learningLanguage)} - {user.learningProficiency || "Beginner"}
                        </span>
                      </div>

                      {user.bio && <p className="text-sm opacity-70">{user.bio}</p>}

                      {/* Action button */}
                      <button
                        className={`btn w-full mt-2 ${
                          hasRequestBeenSent ? "btn-disabled" : "btn-primary"
                        } `}
                        onClick={() => sendRequestMutation(user._id)}
                        disabled={hasRequestBeenSent || isPending}
                      >
                        {hasRequestBeenSent ? (
                          <>
                            <CheckCircleIcon className="size-4 mr-2" />
                            Request Sent
                          </>
                        ) : (
                          <>
                            <UserPlusIcon className="size-4 mr-2" />
                            Send Friend Request
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}


        </section>


      </div>

    </div>
  )
}

export default HomePage;

function getLanguageFlag(language) {
  if (!language) return null;

  const langLower = language.toLowerCase();
  const countryCode = LANGUAGE_TO_FLAG[langLower];

  if (countryCode) {
    return (
      <img
        src={`https://flagcdn.com/24x18/${countryCode}.png`}
        alt={`${langLower} flag`}
        className="h-3 mr-1 inline-block"
      />
    );
  }
  return null;
}


