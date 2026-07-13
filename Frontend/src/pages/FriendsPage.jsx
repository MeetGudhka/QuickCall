import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getUserFriends } from '../lib/api.js';
import { SearchIcon, UsersIcon, UserXIcon } from 'lucide-react';
import { Link } from 'react-router';
import FriendCard from '../components/FriendCard.jsx';
import PageLoader from '../components/PageLoader.jsx';

const FriendsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: friends = [], isLoading } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  const filteredFriends = friends.filter(friend =>
    friend.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    friend.nativeLanguage.toLowerCase().includes(searchQuery.toLowerCase()) ||
    friend.learningLanguage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className='p-4 sm:p-6 lg:p-8 min-h-screen bg-base-100'>
      <div className='container mx-auto max-w-6xl space-y-8'>
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-base-200 p-6 rounded-2xl shadow-sm border border-base-300">
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight flex items-center gap-3">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <UsersIcon className="size-8" />
              </div>
              My Friends
              {!isLoading && <span className="badge badge-primary badge-lg">{friends.length}</span>}
            </h1>
            <p className="opacity-70 mt-3 text-sm sm:text-base">
              Manage your language exchange partners and start chatting!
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

        {/* Content Section */}
        {isLoading ? (
          <div className='flex justify-center items-center py-32'>
            <span className='loading loading-dots loading-lg text-primary' />
          </div>
        ) : friends.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-base-200 rounded-3xl border border-base-300 border-dashed m-4">
            <div className="p-4 bg-base-300 rounded-full mb-4">
              <UserXIcon className="size-12 text-base-content opacity-50" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No friends yet</h3>
            <p className="opacity-70 mb-8 max-w-md">
              Your friends list is currently empty. Go to the Home page to discover new language partners and send them a request!
            </p>
            <Link to="/" className="btn btn-primary px-8 rounded-full shadow-md hover:shadow-lg transition-transform hover:-translate-y-0.5">
              Discover Partners
            </Link>
          </div>
        ) : filteredFriends.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-base-200 rounded-3xl m-4">
            <SearchIcon className="size-16 text-base-content opacity-30 mb-4" />
            <h3 className="text-xl font-bold mb-2">No matches found</h3>
            <p className="opacity-70">
              We couldn't find any friends matching "{searchQuery}".
            </p>
            <button
              className="btn btn-outline btn-sm mt-6 rounded-full px-6"
              onClick={() => setSearchQuery("")}
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 pb-10'>
            {filteredFriends.map((friend) => (
              <div key={friend._id} className="transform hover:-translate-y-1.5 transition-all duration-300 hover:shadow-xl rounded-2xl">
                <FriendCard yaardost={friend} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FriendsPage;
