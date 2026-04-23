import React, { useState, useRef } from 'react';
import { FileText, Sparkles, Loader2, UploadCloud, CheckCircle2, TrendingUp, AlertTriangle, File, X, Info } from 'lucide-react';

export default function ResumeAnalyzer() {
    const [file, setFile] = useState(null);
    const [uploadError, setUploadError] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [extractionStep, setExtractionStep] = useState(0); 
    const [results, setResults] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const validateFile = (selectedFile) => {
        if (!selectedFile) return false;
        
        // Checking by extension since precise mime types can sometimes fail on different OS
        const name = selectedFile.name.toLowerCase();
        if (!name.endsWith('.pdf') && !name.endsWith('.docx')) {
            setUploadError('Invalid file format. Please upload a PDF or DOCX file.');
            setFile(null);
            return false;
        }

        setUploadError('');
        setFile(selectedFile);
        return true;
    };

    const handleFileChange = (e) => validateFile(e.target.files[0]);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        validateFile(e.dataTransfer.files[0]);
    };

    const handleAnalyze = () => {
        if (!file) return;

        setIsAnalyzing(true);
        setResults(null);
        setExtractionStep(1);
        
        // Simulating stepped AI extraction & processing
        setTimeout(() => setExtractionStep(2), 800); // Extracting text
        setTimeout(() => setExtractionStep(3), 1600); // Analyzing keywords
        setTimeout(() => {
            setResults({
                atsScore: 74,
                skills: ['JavaScript', 'React', 'Node.js', 'Express', 'Tailwind', 'Git'],
                missingKeywords: ['Docker', 'AWS', 'System Design', 'CI/CD', 'TypeScript', 'Agile'],
                strengths: [
                    'Clear quantifiable metrics in recent projects.',
                    'Strong frontend technology stack listed.',
                    'Good use of action verbs in experience section.'
                ],
                weaknesses: [
                    'Lacks cloud infrastructure or DevOps keywords.',
                    'Education section is missing graduation date.',
                    'Some bullet points exceed two lines, reducing readability.'
                ],
                improvements: [
                    'Add a dedicated "Projects" section to highlight full-stack capabilities.',
                    'Include a professional summary statement to establish context.',
                    'Add specific framework versions (e.g., React 18, Node 20) to bypass strict ATS filters.'
                ]
            });
            setIsAnalyzing(false);
            setExtractionStep(0);
        }, 2500);
    };

    return (
        <div className="max-w-5xl mx-auto w-full space-y-8 animate-fade-in pb-12">
             <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900 rounded-2xl md:rounded-3xl p-6 md:p-10 text-white relative overflow-hidden shadow-2xl border border-indigo-800/50">
                <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
                <div className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-8 items-center text-center md:text-left">
                    <div className="w-16 h-16 md:w-24 md:h-24 bg-white/10 backdrop-blur-md rounded-xl md:rounded-2xl flex items-center justify-center shrink-0 border border-white/20 shadow-inner">
                        <FileText className="w-8 h-8 md:w-12 md:h-12 text-indigo-300" />
                    </div>
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black mb-2 md:mb-3 tracking-tight">AI Resume Analyzer</h2>
                        <p className="text-indigo-200 leading-relaxed max-w-xl text-sm md:text-lg opacity-90">
                            Upload your resume to check its ATS compatibility, uncover missing keywords, and get actionable improvements for technical roles.
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 md:p-8 shadow-sm">
                <div 
                    className={`relative border-2 border-dashed rounded-2xl p-8 md:p-12 text-center transition-all ${
                        isDragging 
                            ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/10' 
                            : 'border-gray-300 dark:border-gray-700 hover:border-purple-400 dark:hover:border-purple-600 bg-gray-50 dark:bg-gray-800/50'
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                >
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        accept=".pdf,.docx"
                        className="hidden" 
                    />
                    
                    {!file ? (
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <div className="w-16 h-16 bg-white dark:bg-gray-800 rounded-full shadow-sm flex items-center justify-center mb-2">
                                <UploadCloud className="w-8 h-8 text-purple-500" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Drag & drop your resume</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Supports PDF and DOCX (Max 5MB)</p>
                            </div>
                            <button 
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="mt-4 px-6 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-purple-600 dark:hover:text-purple-400 transition-colors shadow-sm"
                            >
                                Browse Files
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center">
                            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mb-4">
                                <File className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">{file.name}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            <button 
                                onClick={(e) => { e.stopPropagation(); setFile(null); setResults(null); }}
                                className="mt-4 flex items-center gap-2 text-sm font-semibold text-red-500 hover:text-red-700 transition-colors"
                            >
                                <X className="w-4 h-4" /> Remove File
                            </button>
                        </div>
                    )}
                </div>

                {uploadError && (
                    <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800/50 rounded-xl flex items-center gap-3 text-red-700 dark:text-red-400 animate-slide-up">
                        <AlertTriangle className="w-5 h-5 shrink-0" />
                        <p className="text-sm font-medium">{uploadError}</p>
                    </div>
                )}

                <div className="flex justify-end mt-6">
                    <button 
                        onClick={handleAnalyze}
                        disabled={isAnalyzing || !file}
                        className="w-full sm:w-auto min-w-[200px] bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
                    >
                        {isAnalyzing ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                {extractionStep === 1 && "Reading File..."}
                                {extractionStep === 2 && "Extracting Text..."}
                                {extractionStep === 3 && "Analyzing Score..."}
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-5 h-5" />
                                Analyze Resume
                            </>
                        )}
                    </button>
                </div>
            </div>

            {results && (
                <div className="animate-slide-up space-y-6">
                    {/* Header metrics */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* ATS Score Card */}
                        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
                            <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-orange-400 to-yellow-400"></div>
                            <h3 className="text-gray-500 dark:text-gray-400 font-bold mb-4 flex items-center gap-2 uppercase tracking-wider text-sm"><TrendingUp className="w-4 h-4"/> Estimated ATS Score</h3>
                            <div className="relative w-32 h-32 flex items-center justify-center mt-2">
                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                                    <path className="text-gray-100 dark:text-gray-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                    <path className={`${results.atsScore > 70 ? 'text-yellow-500' : 'text-orange-500'}`} strokeDasharray={`${results.atsScore}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokelinecap="round" />
                                </svg>
                                <div className="absolute flex flex-col items-center justify-center text-gray-900 dark:text-white">
                                    <span className="text-4xl font-black">{results.atsScore}</span>
                                    <span className="text-xs font-bold text-gray-400">/ 100</span>
                                </div>
                            </div>
                            <p className="mt-6 text-sm text-gray-600 dark:text-gray-400">Good, but needs optimization.</p>
                        </div>

                        {/* Keywords Card */}
                        <div className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                                <div>
                                    <h3 className="text-gray-900 dark:text-white font-bold mb-4 flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-green-500" /> Skills Detected
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {results.skills.map(skill => (
                                            <span key={skill} className="px-3 py-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg text-sm font-semibold border border-green-200/50 dark:border-green-800/30">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="relative">
                                    <div className="absolute -left-4 top-0 bottom-0 w-px bg-gray-100 dark:bg-gray-800 hidden md:block"></div>
                                    <h3 className="text-gray-900 dark:text-white font-bold mb-4 flex items-center gap-2">
                                        <AlertTriangle className="w-5 h-5 text-orange-500" /> Missing Keywords
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {results.missingKeywords.map(keyword => (
                                            <span key={keyword} className="px-3 py-1.5 bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 rounded-lg text-sm font-semibold border border-orange-200/50 dark:border-orange-800/30">
                                                {keyword}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Detailed Analysis Output */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2 border-b border-gray-100 dark:border-gray-800 pb-4">
                                💪 Top Strengths
                            </h3>
                            <ul className="space-y-4">
                                {results.strengths.map((str, i) => (
                                    <li key={i} className="flex gap-3 text-gray-700 dark:text-gray-300">
                                        <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                        <span className="leading-relaxed">{str}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-8 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2 border-b border-gray-100 dark:border-gray-800 pb-4">
                                ⚠️ Areas for Improvement
                            </h3>
                            <ul className="space-y-4">
                                {results.weaknesses.map((weak, i) => (
                                    <li key={i} className="flex gap-3 text-gray-700 dark:text-gray-300">
                                        <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                                        <span className="leading-relaxed">{weak}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-indigo-900/10 border border-blue-100 dark:border-blue-900/30 rounded-3xl p-8">
                        <h3 className="text-lg font-bold text-blue-900 dark:text-blue-300 mb-6 flex items-center gap-2">
                            <Info className="w-6 h-6 text-blue-500" /> Suggested Action Plan
                        </h3>
                        <div className="grid gap-4">
                            {results.improvements.map((imp, idx) => (
                                <div key={idx} className="bg-white dark:bg-gray-900/50 p-5 rounded-2xl border border-white dark:border-gray-800 shadow-sm flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold shrink-0">
                                        {idx + 1}
                                    </div>
                                    <p className="text-gray-700 dark:text-gray-300 font-medium leading-relaxed pt-1">{imp}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
