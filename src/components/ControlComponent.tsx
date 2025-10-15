import { Play, RotateCcw, Trash2 } from "lucide-react";

interface Cell {
    row: number;
    col: number;
    type: CellType;
}

type CellType = 'empty' | 'start' | 'end' | 'obstacle' | 'visited' | 'path';

interface ControlsProps {
    rows: number;
    cols: number;
    algorithm: 'bfs' | 'dfs';
    mode: 'start' | 'end' | 'obstacle';
    isVisualizing: boolean;
    start: Cell | null;
    end: Cell | null;
    onRowsChange: (rows: number) => void;
    onColsChange: (cols: number) => void;
    onAlgorithmChange: (algorithm: 'bfs' | 'dfs') => void;
    onModeChange: (mode: 'start' | 'end' | 'obstacle') => void;
    onVisualize: () => void;
    onClearPath: () => void;
    onClearAll: () => void;
}

const Controls: React.FC<ControlsProps> = ({
    rows,
    cols,
    algorithm,
    mode,
    isVisualizing,
    start,
    end,
    onRowsChange,
    onColsChange,
    onAlgorithmChange,
    onModeChange,
    onVisualize,
    onClearPath,
    onClearAll,
}) => {
    return (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div>
                    <label htmlFor="rows-input" className="block text-sm font-medium text-gray-700 mb-1">Rows: {rows}</label>
                    <input
                        id="rows-input"
                        type="range"
                        min="5"
                        max="25"
                        value={rows}
                        onChange={(e) => onRowsChange(Number(e.target.value))}
                        disabled={isVisualizing}
                        className="w-full"
                        aria-label={`Grid rows: ${rows}`}
                        title={`Set grid rows (current: ${rows})`}
                    />
                </div>

                <div>
                    <label htmlFor="cols-input" className="block text-sm font-medium text-gray-700 mb-1">Columns: {cols}</label>
                    <input
                        id="cols-input"
                        type="range"
                        min="5"
                        max="30"
                        value={cols}
                        onChange={(e) => onColsChange(Number(e.target.value))}
                        disabled={isVisualizing}
                        className="w-full"
                        aria-label={`Grid columns: ${cols}`}
                        title={`Set grid columns (current: ${cols})`}
                    />
                </div>

                <div>
                    <label htmlFor="algorithm-select" className="block text-sm font-medium text-gray-700 mb-1">Algorithm</label>
                    <select
                        id="algorithm-select"
                        value={algorithm}
                        onChange={(e) => onAlgorithmChange(e.target.value as 'bfs' | 'dfs')}
                        disabled={isVisualizing}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        aria-label="Select pathfinding algorithm"
                        title="Choose pathfinding algorithm"
                    >
                        <option value="bfs">BFS (Shortest)</option>
                        <option value="dfs">DFS</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="mode-select" className="block text-sm font-medium text-gray-700 mb-1">Mode</label>
                    <select
                        id="mode-select"
                        value={mode}
                        onChange={(e) => onModeChange(e.target.value as 'start' | 'end' | 'obstacle')}
                        disabled={isVisualizing}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        aria-label="Select placement mode"
                        title="Choose what to place on the grid"
                    >
                        <option value="start">Place Start</option>
                        <option value="end">Place End</option>
                        <option value="obstacle">Draw Obstacles</option>
                    </select>
                </div>
            </div>

            <div className="flex gap-3 flex-wrap">
                <button
                    onClick={onVisualize}
                    disabled={isVisualizing || !start || !end}
                    className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
                >
                    <Play size={18} />
                    Visualize Path
                </button>

                <button
                    onClick={onClearPath}
                    disabled={isVisualizing}
                    className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
                >
                    <RotateCcw size={18} />
                    Clear Path
                </button>

                <button
                    onClick={onClearAll}
                    disabled={isVisualizing}
                    className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 transition"
                >
                    <Trash2 size={18} />
                    Clear All
                </button>
            </div>
        </div>
    );
};

export default Controls;