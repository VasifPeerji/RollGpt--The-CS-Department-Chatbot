import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Sparkles, Loader2, ChevronUp, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
// Remove the Next.js import and use browser location instead

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  isLoading?: boolean;
}

const TypingIndicator = () => (
  <div className="flex space-x-2 p-2">
    <motion.div
      className="w-2 h-2 bg-primary rounded-full"
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 1, repeat: Infinity }}
    />
    <motion.div
      className="w-2 h-2 bg-primary rounded-full"
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
    />
    <motion.div
      className="w-2 h-2 bg-primary rounded-full"
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
    />
  </div>
);

const commonQuestions = [
  "How can you help me?",
  "What are the college timings?",
  "Is there any scholarship provided?",
  "How does the attendance system work?",
  "What are the admission requirements for MCA?",
  "Where is the college located?",
  "Can you tell me the total number of seats for Aiml?",
  "Can you tell me the fees for the CS program?",
  "How experienced are the faculty members?",
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      text: "Hello! I'm your CS Department AI assistant. How can I help you today?", 
      isBot: true 
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  
  // Get current pathname using window.location instead of Next.js
  const [pathname, setPathname] = useState('');
  
  useEffect(() => {
    // Set the initial pathname
    const currentPath = window.location.pathname;
    setPathname(currentPath);
    
    // Optional: Log for debugging
    // console.log('Current path:', currentPath);
    
    // Optional: Update pathname if it changes (for SPA navigation)
    const handleLocationChange = () => {
      const newPath = window.location.pathname;
      setPathname(newPath);
      // console.log('Path changed to:', newPath);
    };
    
    // Listen for popstate events (back/forward navigation)
    window.addEventListener('popstate', handleLocationChange);
    
    // For single-page apps, you might need to intercept link clicks
    // This is a basic implementation - you might need something more robust
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement | null;
      if (target && target.tagName === 'A' && target.href && !target.target) {
        e.preventDefault();
        const url = new URL(target.href);
        window.history.pushState({}, '', url.pathname);
        handleLocationChange();
      }
    };
    
    document.addEventListener('click', handleClick);
    
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      document.removeEventListener('click', handleClick);
    };
  }, []);
  
  // Check if current page is home page - more specific check with debugging
  const isHomePage = pathname === '/' || pathname === '/home' || pathname === '/index';
  
  // Check if device is mobile using window width
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    // Handler to call on window resize
    function handleResize() {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      // console.log('Device is mobile:', mobile);
    }
    
    // Set size on initial component mount
    handleResize();
    
    // Add event listener
    window.addEventListener('resize', handleResize);
    
    // Remove event listener on cleanup
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Determine if button should be shown based on page and device
  const showButton = !isMobile || (isMobile && isHomePage);
  
  // Log the decision for debugging
  // useEffect(() => {
  //   console.log('Show button calculation:', {
  //     isMobile,
  //     isHomePage,
  //     showButton: !isMobile || (isMobile && isHomePage)
  //   });
  // }, [isMobile, isHomePage]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);


const handleSend = async (text: string = input) => {
  if (!text.trim()) return;

  const userMessage = { id: Date.now(), text, isBot: false };
  setMessages(prev => [...prev, userMessage]);
  setInput('');
  setIsTyping(true);
  setShowSuggestions(false);

  try {
    const response = await fetch('http://localhost:5000/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: text }),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch response from server');
    }

    const data = await response.json();
    const botMessage = {
      id: Date.now() + 1,
      text: data.response || 'Sorry, I could not understand that.',
      isBot: true,
    };

    setMessages(prev => [...prev, botMessage]);
  } catch (error) {
    const errorMessage = {
      id: Date.now() + 2,
      text: 'There was an error communicating with the server. Please try again later.',
      isBot: true,
    };
    setMessages(prev => [...prev, errorMessage]);
  } finally {
    setIsTyping(false);
  }
};

const SafeMessage = ({ text }: { text: string }) => {
  const parts = text.split(/(<a.*?<\/a>)/g);
  
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('<a') && part.endsWith('</a>')) {
          // Extract href and text from anchor tag
          const hrefMatch = part.match(/href="([^"]*)"/);
          const textMatch = part.match(/>(.*?)<\/a>/);
          
          if (hrefMatch && textMatch) {
            return (
              <a 
                key={i} 
                href={hrefMatch[1]} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-500 underline"
              >
                {textMatch[1]}
              </a>
            );
          }
        }
        return part.split('\n').map((line, j) => (
          <span key={`${i}-${j}`}>
            {line}
            {j < part.split('\n').length - 1 && <br />}
          </span>
        ));
      })}
    </>
  );
};


  // If button shouldn't be shown and chat isn't open, return null
  if (!showButton && !isOpen) {
    // console.log('Component not rendering because showButton is false and chat is not open');
    return null;
  }

  return (
    <>
      {showButton && (
        <motion.button
          className="fixed bottom-4 right-4 z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsOpen(true)}
        >
          <div className="bg-primary text-primary-foreground rounded-full p-2 md:p-4 shadow-lg hover:shadow-xl transition-shadow">
            <MessageSquare className="h-5 w-5 md:h-6 md:w-6" />
          </div>
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed bottom-8 right-0 w-[90vw] md:w-[380px] h-[80vh] md:h-[600px] bg-background/95 backdrop-blur-sm border rounded-lg shadow-lg overflow-hidden z-50 max-w-[380px] mx-4"
          >
            {/* Header */}
            <div className="p-4 border-b flex justify-between items-center bg-primary/5">
              <div className="flex items-center space-x-2">
                <Bot className="h-5 w-5 text-foreground" />
                <div>
                  <h2 className="font-semibold text-foreground">CS Department FAQ</h2>
                  <p className="text-xs text-muted-foreground">Quick answers to common questions</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 p-2"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Messages */}
            <ScrollArea 
              className="h-[calc(80vh-8rem)] md:h-[calc(600px-8rem)] px-4 pb-12 relative" 
              ref={scrollAreaRef}
            >
              <div className="space-y-4 py-4">
                {messages.map((message) => (
  <motion.div
    key={message.id}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className={cn(
      "flex w-full",
      message.isBot ? "justify-start" : "justify-end"
    )}
  >
    <div className={`flex items-start ${message.isBot ? 'space-x-2' : 'space-x-2 flex-row-reverse'} max-w-full`}>
      {/* Avatar */}
      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
        {message.isBot ? (
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Bot className="h-4 w-4 text-foreground" />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <User className="h-4 w-4 text-primary-foreground" />
          </div>
        )}
      </div>
      
      {/* Message Content */}
      <div
        className={cn(
          "rounded-lg p-3 break-words max-w-[calc(100%-3rem)]",
          message.isBot
            ? "bg-muted text-foreground"
            : "bg-primary text-primary-foreground"
        )}
      >
        <SafeMessage text={message.text} />
      </div>
    </div>
  </motion.div>
))}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Loader2 className="h-4 w-4 text-foreground animate-spin" />
                      </div>
                      <div className="bg-muted rounded-lg">
                        <TypingIndicator />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Common Questions */}
              {showSuggestions && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-4"
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <Sparkles className="h-4 w-4 text-foreground" />
                    <span className="text-sm font-medium text-foreground">Common Questions</span>
                  </div>
                  <div className="space-y-2">
                    {commonQuestions.map((question, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        className="w-full justify-start text-left h-auto py-2 px-3 text-foreground"
                        onClick={() => handleSend(question)}
                      >
                        {question}
                      </Button>
                    ))}
                  </div>
                </motion.div>
              )}
            </ScrollArea>

            {/* Input */}
            <div className="absolute pb-2 bottom-0 left-0 right-0 p-4 border-t bg-background/50 backdrop-blur-sm">
              <div className="flex space-x-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question..."
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  className="border-primary/20"
                />
                <Button 
                  onClick={() => handleSend()}
                  size="icon"
                  variant="default"
                  className="shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 p-2"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="w-full mt-2 text-xs text-muted-foreground"
                onClick={() => setShowSuggestions(!showSuggestions)}
              >
                {showSuggestions ? (
                  <ChevronUp className="h-4 w-4 mr-1" />
                ) : (
                  <ChevronDown className="h-4 w-4 mr-1" />
                )}
                {showSuggestions ? 'Hide suggestions' : 'Show suggestions'}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}