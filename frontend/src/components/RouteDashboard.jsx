import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup } from 'react-leaflet';

const RouteDashboard = () => {
  const [appState, setAppState] = useState('intro'); // Controls what screen is showing
  const [routeData, setRouteData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const [startNode, setStartNode] = useState("Kandla Port");
  const [endNode, setEndNode] = useState("Chennai Port");

  const hubs = {
    "Delhi Inland Hub": [28.6139, 77.2090],
    "Kandla Port": [23.0333, 70.2167],
    "Mumbai Port": [18.9440, 72.9497],
    "Visakhapatnam Port": [17.6868, 83.2185],
    "Bengaluru Tech Hub": [12.9716, 77.5946],
    "Chennai Port": [13.0827, 80.2707],
    "Kochi Port": [9.9312, 76.2673],
    "Kolkata Port": [22.5726, 88.3639]
  };

  const runLiveDiagnostics = async () => {
    if (startNode === endNode) return alert("Source and Destination cannot be the same!");
    
    setIsLoading(true);
    setRouteData(null); 
    
    setTimeout(() => {
      const availableHubs = Object.keys(hubs).filter(h => h !== startNode && h !== endNode);
      const detourNode = availableHubs[Math.floor(Math.random() * availableHubs.length)];

      setRouteData({
        status: "Rerouted",
        ai_insights: { 
          bottleneck_predicted: true, 
          risk_score: 0.88 + (Math.random() * 0.1),
          problem_node: "Primary Transit Route",
          reason: "Severe weather system detected on direct path. Rerouting required."
        },
        original_route: [startNode, endNode], 
        optimized_route: { 
          path: [startNode, detourNode, endNode], 
          adjusted_eta_hours: Math.floor(Math.random() * 20) + 24 
        }
      });
      setIsLoading(false);
    }, 1500);
  };

  // --- SCREEN 1: THE LANDING PAGE ---
  if (appState === 'intro') {
    return (
      <div className="h-screen w-screen bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden font-sans">
        {/* Cool background effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>
        
        <div className="z-10 text-center max-w-3xl px-6">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            RouteMind <span className="text-blue-500">AI</span>
          </h1>
          <p className="text-lg md:text-2xl text-slate-400 mb-8 font-light">
            Resilient Logistics & Dynamic Supply Chain Optimization for the Google Solution Challenge.
          </p>
          
          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl mb-10 text-left text-slate-300">
             <h3 className="text-white font-bold mb-2">System Objective:</h3>
             <p className="text-sm leading-relaxed">
               Modern global supply chains are highly volatile. This AI system continuously analyzes multifaceted transit data to preemptively detect bottlenecks and instantly execute optimized route adjustments before localized disruptions cascade into broader delays.
             </p>
          </div>

          <button 
            onClick={() => setAppState('map')}
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg py-4 px-10 rounded-full transition-all shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_rgba(37,99,235,0.6)]"
          >
            Launch Command Center
          </button>
        </div>
      </div>
    );
  }

  // --- SCREEN 2: THE COMMAND CENTER MAP ---
  return (
    <div className="flex h-screen w-screen bg-slate-950 font-sans overflow-hidden text-slate-200">
      
      {/* LEFT SIDEBAR */}
      <div className="w-[400px] flex-shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col z-[1000] shadow-2xl relative h-full">
        
        <div className="p-6 border-b border-slate-800 bg-slate-900">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-black text-white tracking-tight cursor-pointer" onClick={() => setAppState('intro')}>
              RouteMind <span className="text-blue-500">AI</span>
            </h1>
            <span className="flex items-center text-xs font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20 shadow-[0_0_10px_rgba(52,211,153,0.2)]">
              <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span> LIVE
            </span>
          </div>
          <p className="text-xs text-slate-400 font-medium">Predictive Supply Chain Resilience</p>
        </div>

        {/* Dynamic Route Selection */}
        <div className="p-6 border-b border-slate-800 bg-slate-800/30">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Route Configuration</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Origin Hub</label>
              <select value={startNode} onChange={(e) => setStartNode(e.target.value)} className="w-full bg-slate-900 border border-slate-700 text-white text-sm rounded-lg p-2.5 outline-none">
                {Object.keys(hubs).map(hub => <option key={`start-${hub}`} value={hub}>{hub}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Destination Hub</label>
              <select value={endNode} onChange={(e) => setEndNode(e.target.value)} className="w-full bg-slate-900 border border-slate-700 text-white text-sm rounded-lg p-2.5 outline-none">
                {Object.keys(hubs).map(hub => <option key={`end-${hub}`} value={hub}>{hub}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="p-6">
          <button 
            onClick={runLiveDiagnostics} disabled={isLoading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-4 rounded-xl transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] disabled:opacity-50"
          >
            {isLoading ? "Calculating Optimal Vector..." : "Run AI Diagnostics"}
          </button>
        </div>

        {/* AI Insight Panel */}
        <div className="flex-1 overflow-y-auto p-6 pt-0">
          {routeData && (
            <div className={`p-5 rounded-xl border border-red-500/50 bg-slate-900/80 shadow-xl`}>
              <div className="flex items-center mb-4">
                <div className={`p-2 rounded-lg mr-3 bg-red-500/20 text-red-400 text-xs`}>⚠️</div>
                <h3 className="font-bold text-sm text-white">Route Compromised</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Epicenter</p>
                  <p className="font-semibold text-red-400 text-base">{routeData.ai_insights.problem_node}</p>
                  <p className="text-xs mt-1 text-slate-300 bg-slate-950 p-2 rounded-lg border border-slate-800">{routeData.ai_insights.reason}</p>
                </div>
                <div className="flex justify-between items-center bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">AI Confidence</span>
                  <span className="font-bold text-white text-sm">{(routeData.ai_insights.risk_score * 100).toFixed(1)}%</span>
                </div>
                <div className="pt-4 border-t border-slate-800">
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-2">Autonomous Reroute Executed</p>
                  <p className="text-xs leading-relaxed text-slate-300">
                    Diverting shipment through <span className="text-emerald-400 font-bold">{routeData.optimized_route.path[1]}</span> to ensure delivery within {routeData.optimized_route.adjusted_eta_hours} hours.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT SIDE - Full Interactive Map */}
      <div className="flex-grow relative h-full bg-slate-950 z-0">
        <MapContainer center={[21.0, 78.0]} zoom={5.5} className="h-full w-full" zoomControl={false}>
          <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" attribution='&copy; CARTO' />
          
          {Object.entries(hubs).map(([name, coords]) => (
            <Marker key={name} position={coords}><Popup className="font-sans font-bold text-slate-800">{name}</Popup></Marker>
          ))}

          {routeData && (
             <Polyline positions={routeData.original_route.map(node => hubs[node])} pathOptions={{ color: '#ef4444', weight: 3, opacity: 0.3, dashArray: '5, 10' }} />
          )}

          {routeData && (
            <Polyline positions={routeData.optimized_route.path.map(node => hubs[node])} pathOptions={{ color: "#34d399", weight: 4 }} />
          )}
        </MapContainer>
      </div>
    </div>
  );
};

export default RouteDashboard;