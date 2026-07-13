import { SparklesIcon } from "lucide-react";
import toast from "react-hot-toast";

const ICEBREAKERS = [
  "What is your favorite idiom in your native language?",
  "If you could instantly be fluent in another language, which one and why?",
  "What’s a common misconception about learning your language?",
  "What is a word in your language that doesn't have a direct English translation?",
  "If I visited your country, what is the first phrase I should know?",
  "What’s your favorite movie or TV show to watch in your target language?",
  "What has been the hardest part of learning a new language for you?",
  "Do you have any funny stories about making a language mistake?",
  "What food from your country would you recommend to a foreigner?",
];

function IcebreakerButton({ channel }) {
  const handleGenerate = () => {
    if (!channel) return;
    const randomPrompt = ICEBREAKERS[Math.floor(Math.random() * ICEBREAKERS.length)];
    
    channel.sendMessage({
      text: `✨ Icebreaker: ${randomPrompt}`,
    });
    toast.success("Icebreaker sent!");
  };

  return (
    <div className="absolute top-0 right-16 p-3 z-10 flex items-center justify-end h-[53px]">
      <button 
        onClick={handleGenerate} 
        className="btn btn-warning btn-sm text-white flex items-center gap-1.5 shadow-sm transform hover:scale-105 transition-transform"
        title="Send a random Icebreaker!"
      >
        <SparklesIcon className="size-4" />
        <span className="hidden sm:inline font-semibold">Icebreaker</span>
      </button>
    </div>
  );
}

export default IcebreakerButton;
