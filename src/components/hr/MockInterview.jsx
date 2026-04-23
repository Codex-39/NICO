import React, { useState, useEffect, useRef } from 'react';
import { Bot, Mic, Play, Loader2, FastForward, CheckCircle, BarChart, RefreshCcw, User, Check, Send, StopCircle, Award, Target, MessageSquare } from 'lucide-react';

const CATEGORIES = [
    { id: 'hr', name: 'HR Questions', desc: 'General screening & cultural fit baseline', icon: User },
    { id: 'behavioral', name: 'Behavioral Questions', desc: 'Past experiences & conflict resolution', icon: MessageSquare },
    { id: 'resume', name: 'Resume Based', desc: 'Deep dive into your specific projects', icon: Target },
    { id: 'strength', name: 'Strength/Weakness', desc: 'Self-awareness & professional growth', icon: BarChart },
    { id: 'situational', name: 'Situational Scenarios', desc: 'Hypothetical workplace scenarios', icon: Award }
];

const QUESTION_BANK = {
    'hr': ["Tell me about yourself and your background.", "Why do you specifically want to work at our company?", "Where do you see your career going in the next 5 years?", "Why are you looking to leave your current role?", "How do you stay updated with industry trends?"],
    'behavioral': ["Tell me about a time you had a significant conflict with a teammate.", "Describe a situation where a project failed. What did you learn?", "Give me an example of a time you stepped up to lead a team.", "How do you handle severe pressure and tight deadlines?", "Tell me about a time you went above and beyond your standard duties."],
    'resume': ["Walk me through the architecture of your most prominent project.", "What was the most challenging technical roadblock you solved?", "Why did you choose your current tech stack over alternatives?", "How did you ensure the scalability of your application?", "Tell me about a time you had to learn a completely new framework on the fly."],
    'strength': ["What do you consider your greatest professional strength?", "What is your biggest weakness and how are you mitigating it?", "Describe a time you received harsh criticism. How did you react?", "What is a technical skill you are actively working to improve?", "What unique value proposition do you bring to our engineering team?"],
    'situational': ["What would you do if a senior developer was consistently blocking your code reviews?", "How would you handle rapidly changing requirements from a product manager?", "Imagine you found a critical severity-1 bug right before a massive launch. Action plan?", "How do you ruthlessly prioritize multiple urgent, high-impact tasks?", "What would you do if you fundamentally disagreed with your tech lead's architectural decision?"]
};

// Web Speech API check
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

export default function MockInterview({ onBack }) {
    const [step, setStep] = useState('setup'); // 'setup', 'chat', 'summary'
    const [category, setCategory] = useState(null);
    const [questions, setQuestions] = useState([]);
    
    // Chat state
    const [chat, setChat] = useState([]);
    const [currentIdx, setCurrentIdx] = useState(0);
    const [inputText, setInputText] = useState('');
    
    // UI state
    const [isAiTyping, setIsAiTyping] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [recognition, setRecognition] = useState(null);

    const chatEndRef = useRef(null);

    // Scroll to bottom on new message
    useEffect(() => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [chat, isAiTyping]);

    // Setup speech
    useEffect(() => {
        if (SpeechRecognition) {
            const r = new SpeechRecognition();
            r.continuous = true;
            r.interimResults = true;
            
            r.onresult = (event) => {
                let transcript = '';
                for (let i = 0; i < event.results.length; i++) {
                    transcript += event.results[i][0].transcript;
                }
                setInputText(transcript);
            };

            r.onerror = (e) => {
                console.error("Speech error", e);
                setIsListening(false);
            };

            r.onend = () => {
                setIsListening(false);
            };

            setRecognition(r);
        }
    }, []);

    const toggleListening = () => {
        if (!recognition) return alert('Speech recognition not available in your browser.');
        if (isListening) {
            recognition.stop();
            setIsListening(false);
        } else {
            setInputText('');
            recognition.start();
            setIsListening(true);
        }
    };

    const startInterview = () => {
        if (!category) return;
        setQuestions(QUESTION_BANK[category]);
        setStep('chat');
        setCurrentIdx(0);
        setChat([]);
        
        // Initial formulation
        setIsAiTyping(true);
        setTimeout(() => {
            setChat([{ role: 'ai', text: QUESTION_BANK[category][0] }]);
            setIsAiTyping(false);
        }, 1500);
    };

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        if (!inputText.trim()) return;
        
        if (isListening && recognition) {
            recognition.stop();
            setIsListening(false);
        }

        const userMsg = inputText.trim();
        setInputText('');

        // Simulating the AI evaluating the response and generating feedback
        setIsAiTyping(true);
        
        setTimeout(() => {
            const mockFeedback = {
                confidence: Math.floor(Math.random() * 20) + 75,
                quality: Math.floor(Math.random() * 20) + 75,
                relevance: Math.floor(Math.random() * 20) + 75,
                tip: "Use the STAR method more explicitly. Focus on specific metrics you achieved rather than general tasks."
            };

            setChat(prev => [
                ...prev, 
                { role: 'user', text: userMsg },
                { role: 'feedback', feedback: mockFeedback }
            ]);

            // Next question or finish
            if (currentIdx < 4) {
                setTimeout(() => {
                    setChat(prev => [...prev, { role: 'ai', text: questions[currentIdx + 1] }]);
                    setCurrentIdx(prev => prev + 1);
                    setIsAiTyping(false);
                }, 1000);
            } else {
                setIsAiTyping(false);
                setTimeout(() => setStep('summary'), 2000);
            }
        }, 2000);
    };

    if (step === 'setup') {
        return (
            <div className="flex flex-col min-h-[500px] animate-fade-in bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl md:rounded-3xl p-6 md:p-10 max-w-4xl mx-auto shadow-sm">
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Bot className="w-8 h-8 text-rose-500" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">Configure Mock Interview</h3>
                    <p className="text-sm md:text-base text-gray-500 dark:text-gray-400">
                        Select a target category. The AI will ask you 5 consecutive questions, providing real-time evaluation of your delivery.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {CATEGORIES.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setCategory(cat.id)}
                            className={`flex items-start gap-4 p-5 rounded-2xl border-2 text-left transition-all ${
                                category === cat.id 
                                ? 'border-rose-500 bg-rose-50 dark:bg-rose-900/10' 
                                : 'border-gray-100 dark:border-gray-800 hover:border-rose-200 dark:hover:border-rose-800'
                            }`}
                        >
                            <div className={`p-3 rounded-xl shrink-0 ${category === cat.id ? 'bg-rose-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                                <cat.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className={`font-bold text-lg mb-1 ${category === cat.id ? 'text-rose-900 dark:text-rose-300' : 'text-gray-900 dark:text-white'}`}>{cat.name}</h4>
                                <p className={`text-sm ${category === cat.id ? 'text-rose-700 dark:text-rose-400' : 'text-gray-500 dark:text-gray-400'}`}>{cat.desc}</p>
                            </div>
                        </button>
                    ))}
                </div>

                <div className="flex justify-center mt-auto">
                    <button 
                        onClick={startInterview}
                        disabled={!category}
                        className="w-full sm:w-auto bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 px-12 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 flex items-center justify-center gap-2 text-lg"
                    >
                        <Play className="w-5 h-5 fill-current" /> Begin Session
                    </button>
                </div>
            </div>
        );
    }

    if (step === 'summary') {
        return (
            <div className="animate-fade-in space-y-8 max-w-4xl mx-auto pb-10">
                <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm text-center">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Interview Complete</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">You successfully completed 5 questions in the {CATEGORIES.find(c => c.id === category)?.name} category.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-800/50 p-6 rounded-2xl flex flex-col items-center text-center">
                        <h3 className="text-blue-800 dark:text-blue-300 font-bold mb-2 flex items-center gap-2 text-sm uppercase tracking-wider"><BarChart className="w-4 h-4"/> Overall Confidence</h3>
                        <p className="text-5xl font-black text-blue-600 dark:text-blue-400">86<span className="text-2xl text-blue-400/50">/100</span></p>
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-900/10 border border-purple-200 dark:border-purple-800/50 p-6 rounded-2xl flex flex-col items-center text-center">
                        <h3 className="text-purple-800 dark:text-purple-300 font-bold mb-2 flex items-center gap-2 text-sm uppercase tracking-wider"><MessageSquare className="w-4 h-4"/> Comm. Quality</h3>
                        <p className="text-5xl font-black text-purple-600 dark:text-purple-400">82<span className="text-2xl text-purple-400/50">/100</span></p>
                    </div>
                    <div className="bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800/50 p-6 rounded-2xl flex flex-col items-center text-center">
                        <h3 className="text-orange-800 dark:text-orange-300 font-bold mb-2 flex items-center gap-2 text-sm uppercase tracking-wider"><Target className="w-4 h-4"/> Relevance</h3>
                        <p className="text-5xl font-black text-orange-600 dark:text-orange-400">89<span className="text-2xl text-orange-400/50">/100</span></p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
                            ✅ Strong Areas
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex gap-3 text-gray-700 dark:text-gray-300"><Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" /> High relevance to the prompted questions.</li>
                            <li className="flex gap-3 text-gray-700 dark:text-gray-300"><Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" /> Maintained a professional narrative tone.</li>
                        </ul>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
                            🎯 Next Steps for Practice
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex gap-3 text-gray-700 dark:text-gray-300"><Check className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" /> Reduce filler words during transitions.</li>
                            <li className="flex gap-3 text-gray-700 dark:text-gray-300"><Check className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" /> Structure responses explicitly with Context, Action, and Result formats.</li>
                        </ul>
                    </div>
                </div>

                <div className="flex justify-center pt-4">
                    <button onClick={onBack} className="flex items-center gap-2 font-bold text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
                        <RefreshCcw className="w-5 h-5" /> Return to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    // Active Chat Interview
    return (
        <div className="max-w-4xl mx-auto h-[700px] flex flex-col bg-gray-50 dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-lg animate-fade-in relative z-10">
            {/* Header */}
            <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-rose-100 dark:bg-rose-900/30 rounded-xl flex items-center justify-center border border-rose-200 dark:border-rose-800/50">
                        <Bot className="w-6 h-6 text-rose-600" />
                    </div>
                    <div>
                        <h2 className="font-bold text-lg text-gray-900 dark:text-white leading-tight">AI Interviewer</h2>
                        <span className="text-sm text-gray-500 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> Session Active
                        </span>
                    </div>
                </div>
                <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg font-bold text-sm text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                    Question {Math.min(currentIdx + 1, 5)} of 5
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
                {chat.map((msg, idx) => {
                    if (msg.role === 'ai') {
                        return (
                            <div key={idx} className="flex grid-cols-[auto_1fr] gap-4 max-w-[85%] animate-slide-up">
                                <div className="w-10 h-10 bg-rose-100 dark:bg-rose-900/50 rounded-full flex items-center justify-center shrink-0 border border-rose-200 dark:border-rose-800/50">
                                    <Bot className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                                </div>
                                <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-4 md:p-5 rounded-2xl rounded-tl-sm shadow-sm text-gray-800 dark:text-gray-200 font-medium text-[15px] leading-relaxed">
                                    {msg.text}
                                </div>
                            </div>
                        );
                    }
                    if (msg.role === 'user') {
                        return (
                            <div key={idx} className="flex justify-end gap-4 max-w-[85%] ml-auto animate-slide-up">
                                <div className="bg-rose-600 p-4 md:p-5 rounded-2xl rounded-tr-sm shadow-md text-white font-medium text-[15px] leading-relaxed">
                                    {msg.text}
                                </div>
                            </div>
                        );
                    }
                    if (msg.role === 'feedback') {
                        return (
                            <div key={idx} className="flex justify-center animate-fade-in my-6">
                                <div className="bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-200 dark:border-indigo-800/50 p-5 rounded-2xl w-full max-w-2xl shadow-sm">
                                    <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-4 flex items-center justify-center gap-2">
                                        <BarChart className="w-4 h-4" /> Instant Answer Analysis
                                    </h4>
                                    <div className="grid grid-cols-3 gap-4 mb-4 border-b border-indigo-100 dark:border-indigo-800/30 pb-4">
                                        <div className="text-center">
                                            <div className="text-[10px] text-indigo-400 font-bold uppercase">Confidence</div>
                                            <div className="text-lg font-black text-indigo-700 dark:text-indigo-400">{msg.feedback.confidence}</div>
                                        </div>
                                        <div className="text-center border-l border-r border-indigo-100 dark:border-indigo-800/30">
                                            <div className="text-[10px] text-indigo-400 font-bold uppercase">Quality</div>
                                            <div className="text-lg font-black text-indigo-700 dark:text-indigo-400">{msg.feedback.quality}</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-[10px] text-indigo-400 font-bold uppercase">Relevance</div>
                                            <div className="text-lg font-black text-indigo-700 dark:text-indigo-400">{msg.feedback.relevance}</div>
                                        </div>
                                    </div>
                                    <p className="text-sm text-indigo-800 dark:text-indigo-300 font-medium text-center">
                                        <span className="font-bold text-indigo-600 dark:text-indigo-400">Tip:</span> {msg.feedback.tip}
                                    </p>
                                </div>
                            </div>
                        );
                    }
                    return null;
                })}

                {isAiTyping && (
                    <div className="flex gap-4 max-w-[85%] animate-fade-in">
                        <div className="w-10 h-10 bg-rose-100 dark:bg-rose-900/50 rounded-full flex items-center justify-center shrink-0 border border-rose-200 dark:border-rose-800/50">
                            <Bot className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                        </div>
                        <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1.5 w-20 justify-center">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 md:p-6 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 shrink-0 z-20 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)]">
                <form onSubmit={handleSubmit} className="flex gap-3 items-end">
                    <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden focus-within:ring-2 focus-within:ring-rose-500 focus-within:border-transparent transition-all relative">
                        {isListening && (
                            <div className="absolute top-0 left-0 w-full h-1 bg-rose-500 overflow-hidden">
                                <div className="h-full bg-rose-300 w-1/3 animate-ping"></div>
                            </div>
                        )}
                        <textarea
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder={isListening ? "Listening..." : "Type your answer..."}
                            className={`w-full max-h-[120px] min-h-[56px] p-4 bg-transparent border-none text-gray-900 dark:text-white outline-none resize-none hide-scrollbar placeholder-gray-400 ${isListening ? 'text-rose-600 dark:text-rose-400 font-medium' : ''}`}
                            disabled={isAiTyping}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSubmit();
                                }
                            }}
                        />
                    </div>
                    
                    <button
                        type="button"
                        onClick={toggleListening}
                        disabled={isAiTyping}
                        className={`p-4 rounded-2xl shrink-0 flex items-center justify-center transition-all ${
                            isListening 
                            ? 'bg-rose-100 text-rose-600 hover:bg-rose-200 dark:bg-rose-900/40 dark:text-rose-400 border border-rose-300 dark:border-rose-700 scale-105 shadow-inner' 
                            : 'bg-white dark:bg-gray-800 text-gray-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 border border-gray-200 dark:border-gray-700'
                        }`}
                        title="Voice Input"
                    >
                        {isListening ? <StopCircle className="w-6 h-6 animate-pulse" /> : <Mic className="w-6 h-6" />}
                    </button>
                    
                    <button
                        type="submit"
                        disabled={!inputText.trim() || isAiTyping}
                        className="bg-rose-600 hover:bg-rose-700 text-white p-4 rounded-2xl shrink-0 transition-transform hover:-translate-y-0.5 shadow-md disabled:opacity-50 disabled:hover:translate-y-0 disabled:shadow-none"
                        title="Submit Answer"
                    >
                        <Send className="w-6 h-6" />
                    </button>
                </form>
                <div className="text-center mt-3 text-[11px] text-gray-400 dark:text-gray-500 font-medium tracking-wide">
                    Press <kbd className="font-mono bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded border border-gray-200 dark:border-gray-700">Enter</kbd> to send, or <kbd className="font-mono bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded border border-gray-200 dark:border-gray-700">Shift + Enter</kbd> for new line.
                </div>
            </div>
        </div>
    );
}
