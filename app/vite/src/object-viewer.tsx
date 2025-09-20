// @ts-nocheck
import { ChevronDown, ChevronRight, Copy, Eye, EyeOff, Search } from 'lucide-react';
import { useState } from 'react';

const ObjectViewer = ({currentObject}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFunctions, setShowFunctions] = useState(false);
  const [copiedPath, setCopiedPath] = useState('');
  
  // Sample complex object for demonstration
  // const [currentObject] = useState({
  //   name: "John Doe",
  //   age: 30,
  //   isActive: true,
  //   balance: 1234.56,
  //   address: {
  //     street: "123 Main St",
  //     city: "New York",
  //     coordinates: {
  //       lat: 40.7128,
  //       lng: -74.0060
  //     }
  //   },
  //   hobbies: ["reading", "gaming", "cooking"],
  //   friends: [
  //     { name: "Alice", age: 28 },
  //     { name: "Bob", age: 32 }
  //   ],
  //   metadata: {
  //     createdAt: new Date(),
  //     tags: ["user", "premium", "verified"],
  //     settings: {
  //       notifications: true,
  //       theme: "dark",
  //       privacy: {
  //         showEmail: false,
  //         showPhone: true
  //       }
  //     }
  //   },
  //   calculate: function(x, y) { return x + y; },
  //   asyncFunction: async () => "async result",
  //   nullValue: null,
  //   undefinedValue: undefined,
  //   emptyArray: [],
  //   emptyObject: {}
  // });

  const getTypeColor = (value) => {
    if (value === null) return 'text-gray-500';
    if (value === undefined) return 'text-gray-400';
    
    const type = typeof value;
    switch (type) {
      case 'string': return 'text-green-500';
      case 'number': return 'text-blue-500';
      case 'boolean': return 'text-purple-500';
      case 'function': return 'text-orange-500';
      case 'object': 
        if (Array.isArray(value)) return 'text-yellow-600';
        if (value instanceof Date) return 'text-pink-500';
        return 'text-cyan-500';
      default: return 'text-gray-300';
    }
  };

  const getTypeIcon = (value) => {
    if (value === null || value === undefined) return '∅';
    if (typeof value === 'string') return '"';
    if (typeof value === 'number') return '#';
    if (typeof value === 'boolean') return '✓';
    if (typeof value === 'function') return 'ƒ';
    if (Array.isArray(value)) return '[]';
    if (value instanceof Date) return '📅';
    if (typeof value === 'object') return '{}';
    return '?';
  };

  const formatValue = (value) => {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';
    if (typeof value === 'string') return `"${value}"`;
    if (typeof value === 'function') return `ƒ ${value.name || 'anonymous'}()`;
    if (value instanceof Date) return value.toISOString();
    if (typeof value === 'object' && !Array.isArray(value)) return '{...}';
    if (Array.isArray(value)) return `Array(${value.length})`;
    return String(value);
  };

  const copyToClipboard = (path, value) => {
    const textToCopy = `${path}: ${JSON.stringify(value, null, 2)}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedPath(path);
    setTimeout(() => setCopiedPath(''), 2000);
  };

  const shouldShowItem = (key, value) => {
    if (!showFunctions && typeof value === 'function') return false;
    if (!searchTerm) return true;
    return key.toLowerCase().includes(searchTerm.toLowerCase()) ||
           String(value).toLowerCase().includes(searchTerm.toLowerCase());
  };

  const ObjectItem = ({ keyName, value, depth = 0, path = '' }) => {
    const [isExpanded, setIsExpanded] = useState(depth < 2);
    const isExpandable = (typeof value === 'object' && value !== null) || Array.isArray(value);
    const currentPath = path ? `${path}.${keyName}` : keyName;
    
    if (!shouldShowItem(keyName, value)) return null;

    return (
      <div className={`${depth > 0 ? 'ml-4' : ''} border-l-2 border-gray-700/30 pl-3`}>
        <div className="flex items-center gap-2 py-1 hover:bg-gray-800/50 rounded px-2 group">
          {isExpandable && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex-shrink-0 text-gray-400 hover:text-white transition-colors"
            >
              {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </button>
          )}
          {!isExpandable && <div className="w-4" />}
          
          <span className={`text-xs px-1 rounded ${getTypeColor(value)} bg-gray-800/50`}>
            {getTypeIcon(value)}
          </span>
          
          <span className="text-blue-300 font-medium">{keyName}:</span>
          
          {!isExpandable || !isExpanded ? (
            <span className={`${getTypeColor(value)} font-mono text-sm`}>
              {formatValue(value)}
            </span>
          ) : (
            <span className="text-gray-400 text-sm">
              {Array.isArray(value) ? `Array(${value.length})` : 'Object'}
            </span>
          )}
          
          <button
            onClick={() => copyToClipboard(currentPath, value)}
            className="ml-auto opacity-0 group-hover:opacity-100 text-gray-400 hover:text-white transition-all p-1 hover:bg-gray-700 rounded"
            title="Copy path and value"
          >
            <Copy size={12} />
            {copiedPath === currentPath && (
              <span className="absolute bg-green-600 text-white text-xs px-2 py-1 rounded ml-2">
                Copied!
              </span>
            )}
          </button>
        </div>
        
        {isExpandable && isExpanded && (
          <div className="ml-2">
            {Array.isArray(value) ? (
              value.map((item, index) => (
                <ObjectItem
                  key={index}
                  keyName={`[${index}]`}
                  value={item}
                  depth={depth + 1}
                  path={currentPath}
                />
              ))
            ) : (
              Object.entries(value).map(([key, val]) => (
                <ObjectItem
                  key={key}
                  keyName={key}
                  value={val}
                  depth={depth + 1}
                  path={currentPath}
                />
              ))
            )}
          </div>
        )}
      </div>
    );
  };

  const CustomObjectViewer = ({ obj, title = "Object Viewer" }) => {
    return (
      <div className="bg-gray-900 text-white rounded-lg shadow-2xl border border-gray-700">
        <div className="border-b border-gray-700 p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Eye className="text-blue-400" size={24} />
              {title}
            </h2>
            <div className="text-sm text-gray-400">
              Interactive Object Inspector
            </div>
          </div>
          
          <div className="flex gap-3 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search keys and values..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
              />
            </div>
            
            <button
              onClick={() => setShowFunctions(!showFunctions)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                showFunctions 
                  ? 'bg-orange-600 text-white' 
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {showFunctions ? <EyeOff size={16} /> : <Eye size={16} />}
              Functions
            </button>
          </div>
        </div>
        
        <div className="p-4 max-h-96 overflow-auto custom-scrollbar">
          {Object.entries(obj).map(([key, value]) => (
            <ObjectItem key={key} keyName={key} value={value} />
          ))}
        </div>
        
        <div className="border-t border-gray-700 p-3 bg-gray-800/50">
          <div className="flex justify-between text-xs text-gray-400">
            <span>Total keys: {Object.keys(obj).length}</span>
            <span>Tip: Click arrows to expand/collapse, copy icon to copy path</span>
          </div>
        </div>
        
        <style jsx>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #374151;
            border-radius: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #6b7280;
            border-radius: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #9ca3af;
          }
        `}</style>
      </div>
    );
  };

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-2">Universal Object Viewer</h1>
          <p className="text-gray-300">Inspect any JavaScript object with nested structures, arrays, and functions</p>
        </div>
        
        <CustomObjectViewer obj={currentObject} title="Sample Complex Object" />
        
        <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-3">Features:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Nested objects and arrays
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Type-aware syntax highlighting
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              Interactive expand/collapse
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
              Search functionality
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              Function detection & toggle
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
              Copy path & values
            </div>
          </div>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h4 className="text-md font-medium text-white mb-2">Usage:</h4>
          <code className="text-sm text-green-400 bg-gray-900 p-3 rounded block">
            {`<CustomObjectViewer obj={yourObject} title="My Object" />`}
          </code>
        </div>
      </div>
    </div>
  );
};

export default ObjectViewer;