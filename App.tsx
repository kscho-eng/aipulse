
import React, { useState, useEffect, useCallback } from 'react';
import BodySidebar from './components/BodySidebar';
import UpdateCard from './components/UpdateCard';
import { AI_PLATFORMS } from './constants';
import { AIPlatform, UpdateResponse } from './types';
import { fetchLatestUpdates, fetchGlobalLatestUpdate } from './services/apiService';

const App: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<AIPlatform | null>(AI_PLATFORMS[0]);
  const [updates, setUpdates] = useState<UpdateResponse | null>(null);
  const [globalUpdate, setGlobalUpdate] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingGlobal, setLoadingGlobal] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const getGlobalPulse = useCallback(async (force: boolean = false) => {
    const cacheKey = 'ai_global_pulse';
    const timeKey = 'ai_global_pulse_time';

    if (!force) {
      const cachedData = localStorage.getItem(cacheKey);
      const cachedTime = localStorage.getItem(timeKey);

      if (cachedTime) {
        const lastFetch = new Date(cachedTime).getTime();
        const now = new Date().getTime();
        const oneHour = 60 * 60 * 1000;

        if (now - lastFetch < oneHour && cachedData) {
          setGlobalUpdate(cachedData);
          return;
        }
      }
    }

    setLoadingGlobal(true);
    try {
      const platformNames = AI_PLATFORMS.map(p => p.name);
      const data = await fetchGlobalLatestUpdate(platformNames);
      setGlobalUpdate(data);
      localStorage.setItem(cacheKey, data);
      localStorage.setItem(timeKey, new Date().toISOString());
    } catch (err) {
      console.error("Failed to fetch global update", err);
    } finally {
      setLoadingGlobal(false);
    }
  }, []);

  const getUpdates = useCallback(async (platform: AIPlatform, force: boolean = false) => {
    const cacheKey = `ai_pulse_${platform.id}`;
    const timeKey = `ai_pulse_time_${platform.id}`;

    if (!force) {
      const cachedData = localStorage.getItem(cacheKey);
      const cachedTime = localStorage.getItem(timeKey);
      const isToday = cachedTime && new Date(cachedTime).toDateString() === new Date().toDateString();

      if (isToday && cachedData) {
        setUpdates(JSON.parse(cachedData));
        return;
      }
    }

    setLoading(true);
    setError(null);
    try {
      const data = await fetchLatestUpdates(platform.name);
      setUpdates(data);
      localStorage.setItem(cacheKey, JSON.stringify(data));
      localStorage.setItem(timeKey, new Date().toISOString());
    } catch (err) {
      setError("Failed to fetch the latest AI pulse. Check your connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getGlobalPulse();
    const interval = setInterval(() => getGlobalPulse(true), 3600000); // Hourly refresh
    return () => clearInterval(interval);
  }, [getGlobalPulse]);

  useEffect(() => {
    if (selectedPlatform) {
      getUpdates(selectedPlatform, false);
    }
  }, [selectedPlatform, getUpdates]);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <BodySidebar
        selectedPlatformId={selectedPlatform?.id || null}
        onSelectPlatform={setSelectedPlatform}
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 p-6 shadow-sm z-10">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-black text-black tracking-tight">{selectedPlatform?.name}</h2>
                <span className="text-[10px] font-bold bg-gray-100 text-gray-500 px-2 py-0.5 rounded uppercase">
                  {selectedPlatform?.provider}
                </span>
              </div>
              <p className="text-xs text-blue-600 font-medium mt-1">
                <a href={selectedPlatform?.website} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">
                  Visit {selectedPlatform?.name} Official Site
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </p>
            </div>

            <button
              onClick={() => {
                if (selectedPlatform) {
                  getUpdates(selectedPlatform, true);
                  getGlobalPulse(true);
                }
              }}
              disabled={loading || loadingGlobal}
              className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-800 transition-all flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-50"
            >
              {loading || loadingGlobal ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              )}
              Refresh All
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          <div className="max-w-4xl mx-auto space-y-8">
            <section className="bg-black text-white p-8 rounded-2xl shadow-2xl relative overflow-hidden group border border-gray-800">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-600 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400">Latest Overall AI Update</h3>
                </div>
                {loadingGlobal ? (
                  <div className="h-20 flex items-center">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                      <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                ) : (
                  <p className="text-xl md:text-2xl font-bold leading-tight tracking-tight text-gray-100">
                    {globalUpdate || "Monitoring global AI signals..."}
                  </p>
                )}
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Global Intelligence Feed</span>
                  <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Updated Hourly</span>
                </div>
              </div>
            </section>

            <section>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black text-black flex items-center gap-3">
                  <span className="w-3 h-3 bg-blue-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.6)]"></span>
                  {selectedPlatform?.name} Timeline
                </h3>
              </div>

              {loading ? (
                <div className="flex flex-col items-center justify-center py-24 bg-white rounded-3xl border border-dashed border-gray-200">
                  <div className="w-16 h-16 border-4 border-gray-100 border-t-blue-600 rounded-full animate-spin mb-4"></div>
                  <p className="text-gray-400 font-bold text-sm animate-pulse">Scanning Platform Details...</p>
                </div>
              ) : error ? (
                <div className="bg-red-50 border-2 border-red-100 p-8 rounded-3xl text-center">
                  <p className="text-red-600 font-bold mb-4">{error}</p>
                  <button onClick={() => selectedPlatform && getUpdates(selectedPlatform, true)} className="bg-red-600 text-white px-6 py-2 rounded-xl font-bold">Retry Analysis</button>
                </div>
              ) : updates && (
                <div className="space-y-6 fade-in">
                  {updates.updates.map((update, idx) => (
                    <UpdateCard key={idx} update={update} />
                  ))}

                  {updates.sources.length > 0 && (
                    <div className="mt-12 pt-8 border-t border-gray-200">
                      <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Verified Analysis Sources</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {updates.sources.map((source, idx) => (
                          <a
                            key={idx}
                            href={source.uri}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-2xl hover:border-blue-500 hover:shadow-lg transition-all group"
                          >
                            <div className="bg-gray-50 group-hover:bg-blue-50 p-2 rounded-lg transition-colors">
                              <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                              </svg>
                            </div>
                            <span className="text-xs font-bold text-gray-700 truncate">{source.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
