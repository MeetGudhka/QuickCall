import React, { useEffect, useState } from 'react';
import {useParams} from "react-router";
import useAuthUser from "../hooks/useAuthUser.js"
import { useQuery } from '@tanstack/react-query';
import { getStreamToken } from '../lib/api.js';
import {toast} from "react-hot-toast"

import {
  Channel,
  ChannelHeader,
  Chat,
  MessageInput,
  MessageList,
  Thread,
  Window,
} from "stream-chat-react";
import { StreamChat } from 'stream-chat';
import ChatLoader from '../components/ChatLoader.jsx';
import CallButton from '../components/CallButton.jsx';
import IcebreakerButton from '../components/IcebreakerButton.jsx';

const STREAM_API_KEY=import.meta.env.VITE_STREAM_API_KEY;


const ChatPage = () => {
  const {id:targetUserId}=useParams();
  
  const [chatClient,setChatClient]=useState(null);
  const [channel,setChannel]=useState(null);
  const [loading,setLoading]=useState(true);

  const {authUser}=useAuthUser();

  const {data:tokenData}=useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,  //this will run only when authUser is available
  });

  useEffect(()=>{
    const initChat=async()=>{
      if(!tokenData?.token || !authUser){
        return;
      }
      try{
        console.log("Initializing stream chat client...");

        const client=StreamChat.getInstance(STREAM_API_KEY);

        await client.connectUser({
          id: authUser._id,
          name: authUser.name,
          image: authUser.profilePic?.includes('avatar.iran.liara.run') || !authUser.profilePic ? `https://ui-avatars.com/api/?name=${encodeURIComponent(authUser.name || 'User')}&background=random` : authUser.profilePic,
        },tokenData.token);

        //create a unique channel id for the chat between two users
        const channelId = [authUser._id, targetUserId].sort().join("-");
        //why we are using sort function here because 
        //if user A start chatting with user B then the channel id will be "A-B"
        //if user B start chatting with user A then the channel id will be "B-A"
        //both will be different channel id but both are same chat
        //so to avoid this we are using sort function to make sure that the channel id is always in the same order

        const currChannel=client.channel("messaging",channelId,{
          members: [authUser._id,targetUserId],
        });

        await currChannel.watch();

        setChatClient(client);
        setChannel(currChannel);
      }
      catch(error){
        console.log("Error initializing stream chat client",error);
        toast.error("Could not connect to chat. Please try again later.")
      }
      finally{
        setLoading(false);
      }
    }

    initChat();
  },[tokenData,authUser,targetUserId]);

  const handleVideoCall=()=>{
    if(channel){
      const callUrl=`${window.location.origin}/call/${channel.id}`;

      channel.sendMessage({
        text: `I've started a video call. Join me Here: ${callUrl}`,
      });

      toast.success("Video call link sent succesfully!");
    }
  }


  if(loading || !chatClient || !channel){
    return <ChatLoader/>;
  }

  return (
    <div className="h-[93vh]">
      <Chat client={chatClient}>
        <Channel channel={channel}>
          <div className='w-full relative'>
            <CallButton handleVideoCall={handleVideoCall}/>
            <IcebreakerButton channel={channel}/>
            <Window>
              <ChannelHeader/>
              <MessageList/>
              <MessageInput focus />
              {/* <div className='mt-3'></div> */}
            </Window>
          </div>
          <Thread/>
        </Channel>
      </Chat>
    </div>
  )
}

export default ChatPage