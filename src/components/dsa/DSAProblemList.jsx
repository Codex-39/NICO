import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Code2, AlertCircle, PlayCircle, ChevronRight, CheckCircle2, Circle, ExternalLink, Flame, Trophy } from 'lucide-react';
import { DSA_PROBLEMS } from '../../data/dsaProblems';

const DIFF_COLORS = {
    'Easy': 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-800',
    'Medium': 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800',
    'Hard': 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 border-red-200 dark:border-red-800'
};

const ITEMS_PER_PAGE = 20;

export default function DSAProblemList({ onSelectProblem, solvedProblems = [], onToggleSolved, initialRound }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [difficultyFilter, setDifficultyFilter] = useState('All');
    const [roundFilter, setRoundFilter] = useState(initialRound || 'All');
    const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
    
    // Extract unique topics
    const allTopics = useMemo(() => Array.from(new Set(DSA_PROBLEMS.flatMap(p => (p.topic || '').split(', ')))), []);
    const [topicFilter, setTopicFilter] = useState('All');

    // Extract unique rounds
    const allRounds = useMemo(() => Array.from(new Set(DSA_PROBLEMS.map(p => p.round).filter(Boolean))), []);

    const filteredProblems = useMemo(() => {
        return DSA_PROBLEMS.filter(p => {
            const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesDiff = difficultyFilter === 'All' || p.difficulty === difficultyFilter;
            const matchesTopic = topicFilter === 'All' || (p.topic || '').includes(topicFilter);
            const matchesRound = roundFilter === 'All' || p.round === roundFilter;
            return matchesSearch && matchesDiff && matchesTopic && matchesRound;
        });
    }, [searchQuery, difficultyFilter, topicFilter, roundFilter]);

    const visibleProblems = filteredProblems.slice(0, visibleCount);

    // Reset visible count when filters change
    useEffect(() => {
        setVisibleCount(ITEMS_PER_PAGE);
    }, [searchQuery, difficultyFilter, topicFilter, roundFilter]);

    const handleLoadMore = () => {
        setVisibleCount(prev => Math.min(prev + ITEMS_PER_PAGE, filteredProblems.length));
    };

    return (
        <div className="max-w-6xl mx-auto w-full animate-fade-in space-y-6">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 shadow-sm">
                
                {/* Search & Filters */}
                <div className="flex flex-col lg:flex-row gap-4 items-center justify-between mb-6">
                    <div className="relative flex-1 w-full lg:max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search problems..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                        />
                    </div>
                    
                    <div className="flex flex-wrap gap-3 w-full lg:w-auto">
                        <select
                            value={roundFilter}
                            onChange={(e) => setRoundFilter(e.target.value)}
                            className="min-w-[150px] px-4 py-3 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-gray-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-500 outline-none flex-1 md:flex-none cursor-pointer"
                        >
                            <option value="All">All Rounds</option>
                            {allRounds.map(r => (
                                <option key={r} value={r}>{r}</option>
                            ))}
                        </select>

                        <select
                            value={difficultyFilter}
                            onChange={(e) => setDifficultyFilter(e.target.value)}
                            className="min-w-[150px] px-4 py-3 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-gray-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-500 outline-none flex-1 md:flex-none cursor-pointer"
                        >
                            <option value="All">All Difficulties</option>
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                        </select>
                        
                        <select
                            value={topicFilter}
                            onChange={(e) => setTopicFilter(e.target.value)}
                            className="min-w-[150px] px-4 py-3 bg-gray-50 dark:bg-gray-800 border-none rounded-xl text-gray-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-500 outline-none flex-1 md:flex-none cursor-pointer"
                        >
                            <option value="All">All Topics</option>
                            {allTopics.map(t => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex items-center justify-between mb-4 px-1">
                    <div className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                        Problem List
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 font-bold">
                        Completed: {solvedProblems.length}
                    </div>
                </div>

                {/* Problem List */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-100 dark:border-gray-800 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider">
                                <th className="pb-4 font-semibold pl-4 w-12">Status</th>
                                <th className="pb-4 font-semibold min-w-[250px]">Title</th>
                                <th className="pb-4 font-semibold w-24">Difficulty</th>
                                <th className="pb-4 font-semibold hidden md:table-cell min-w-[150px]">Topics</th>
                                <th className="pb-4 font-semibold text-right pr-4 w-28">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visibleProblems.length > 0 ? (
                                visibleProblems.map((problem) => {
                                    const isSolved = solvedProblems.includes(problem.id);
                                    return (
                                        <tr 
                                            key={problem.id} 
                                            className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
                                        >
                                            <td className="py-5 pl-4 cursor-pointer" onClick={() => onToggleSolved && onToggleSolved(problem.id)}>
                                                {isSolved ? (
                                                    <CheckCircle2 className="w-6 h-6 text-green-500 hover:text-green-600 transition-colors" />
                                                ) : (
                                                    <Circle className="w-6 h-6 text-gray-300 dark:text-gray-600 hover:text-blue-500 transition-colors" />
                                                )}
                                            </td>
                                            <td className="py-5 cursor-pointer" onClick={() => onSelectProblem(problem)}>
                                                <div className="flex flex-col gap-1 items-start">
                                                    <span className="font-bold text-gray-900 dark:text-white text-base flex items-center gap-2">
                                                        {problem.title}
                                                    </span>
                                                    <div className="flex gap-2 mt-1">
                                                        {problem.isFrequentlyAsked && (
                                                            <span className="inline-flex items-center gap-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
                                                                <Flame className="w-3 h-3" /> Frequently Asked
                                                            </span>
                                                        )}
                                                        {problem.isTopInterview && (
                                                            <span className="inline-flex items-center gap-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-[10px] px-2 py-0.5 rounded-full font-bold">
                                                                <Trophy className="w-3 h-3" /> Top Interview
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-5 cursor-pointer" onClick={() => onSelectProblem(problem)}>
                                                <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${DIFF_COLORS[problem.difficulty]}`}>
                                                    {problem.difficulty}
                                                </span>
                                            </td>
                                            <td className="py-5 hidden md:table-cell cursor-pointer" onClick={() => onSelectProblem(problem)}>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {(problem.topic || '').split(', ').slice(0, 2).map((t, idx) => (
                                                        <span key={idx} className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded text-xs font-semibold">
                                                            {t}
                                                        </span>
                                                    ))}
                                                    {(problem.topic || '').split(', ').length > 2 && (
                                                        <span className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded text-xs font-semibold">
                                                            +{(problem.topic || '').split(', ').length - 2}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="py-5 text-right pr-4">
                                                <button 
                                                    onClick={() => onSelectProblem(problem)}
                                                    className="inline-flex items-center justify-end font-bold text-sm bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 px-3 py-1.5 rounded-lg transition-all w-full md:w-auto"
                                                >
                                                    Solve {problem.platform === 'LeetCode' ? <ExternalLink className="w-4 h-4 ml-1.5" /> : <ChevronRight className="w-4 h-4 ml-1.5" />}
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="5" className="py-16 text-center text-gray-500 dark:text-gray-400">
                                        <AlertCircle className="w-10 h-10 mx-auto mb-3 opacity-50" />
                                        <p className="text-lg font-medium">No problems found matching your filters.</p>
                                        <button 
                                            onClick={() => { setSearchQuery(''); setDifficultyFilter('All'); setTopicFilter('All'); setRoundFilter('All'); }}
                                            className="mt-4 text-blue-500 font-semibold hover:underline"
                                        >
                                            Clear all filters
                                        </button>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination / Load More */}
                {visibleCount < filteredProblems.length && (
                    <div className="pt-6 text-center border-t border-gray-100 dark:border-gray-800 mt-4">
                        <button 
                            onClick={handleLoadMore}
                            className="bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold py-2.5 px-6 rounded-xl transition-colors inline-flex items-center gap-2"
                        >
                            Load More ({filteredProblems.length - visibleCount} remaining)
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
