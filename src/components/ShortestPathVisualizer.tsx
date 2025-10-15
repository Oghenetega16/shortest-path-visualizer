import React, { useState, useEffect } from 'react';
import ControlsComponent from './ControlComponent';
import GridComponent from './GridComponent';


type CellType = 'empty' | 'start' | 'end' | 'obstacle' | 'visited' | 'path';

interface Cell {
    row: number;
    col: number;
    type: CellType;
}

interface PathResult {
    path: Cell[];
    visited: Cell[];
    found: boolean;
}

const ShortestPathVisualizer: React.FC = () => {
    const [rows, setRows] = useState(15);
    const [cols, setCols] = useState(20);
    const [grid, setGrid] = useState<Cell[][]>([]);
    const [start, setStart] = useState<Cell | null>(null);
    const [end, setEnd] = useState<Cell | null>(null);
    const [mode, setMode] = useState<'start' | 'end' | 'obstacle'>('start');
    const [isVisualizing, setIsVisualizing] = useState(false);
    const [algorithm, setAlgorithm] = useState<'bfs' | 'dfs'>('bfs');

    useEffect(() => {
        initializeGrid();
    }, [rows, cols]);

    const initializeGrid = () => {
        const newGrid: Cell[][] = [];
        for (let r = 0; r < rows; r++) {
            const row: Cell[] = [];
            for (let c = 0; c < cols; c++) {
                row.push({ row: r, col: c, type: 'empty' });
            }
            newGrid.push(row);
        }
        setGrid(newGrid);
        setStart(null);
        setEnd(null);
    };

    const handleCellClick = (row: number, col: number) => {
        if (isVisualizing) return;

        const newGrid = [...grid];
        const cell = newGrid[row][col];

        if (mode === 'start') {
            if (start) {
                newGrid[start.row][start.col].type = 'empty';
            }
            if (cell.type === 'end') return;
            cell.type = 'start';
            setStart(cell);
        } else if (mode === 'end') {
            if (end) {
                newGrid[end.row][end.col].type = 'empty';
            }
            if (cell.type === 'start') return;
            cell.type = 'end';
            setEnd(cell);
        } else if (mode === 'obstacle') {
            if (cell.type === 'start' || cell.type === 'end') return;
            cell.type = cell.type === 'obstacle' ? 'empty' : 'obstacle';
        }

        setGrid(newGrid);
    };

    const bfs = (startCell: Cell, endCell: Cell): PathResult => {
        const queue: Array<{ cell: Cell; path: Cell[] }> = [{ cell: startCell, path: [startCell] }];
        const visited = new Set<string>();
        const visitedCells: Cell[] = [];
        visited.add(`${startCell.row},${startCell.col}`);

        const directions = [
            [-1, 0], [1, 0], [0, -1], [0, 1]
        ];

        while (queue.length > 0) {
            const { cell, path } = queue.shift()!;

            if (cell.row === endCell.row && cell.col === endCell.col) {
                return { path, visited: visitedCells, found: true };
            }

            for (const [dr, dc] of directions) {
                const newRow = cell.row + dr;
                const newCol = cell.col + dc;
                const key = `${newRow},${newCol}`;

                if (
                    newRow >= 0 && newRow < rows &&
                    newCol >= 0 && newCol < cols &&
                    !visited.has(key) &&
                    grid[newRow][newCol].type !== 'obstacle'
                ) {
                    visited.add(key);
                    const newCell = grid[newRow][newCol];
                    visitedCells.push(newCell);
                    queue.push({ cell: newCell, path: [...path, newCell] });
                }
            }
        }

        return { path: [], visited: visitedCells, found: false };
    };

    const dfs = (startCell: Cell, endCell: Cell): PathResult => {
        const stack: Array<{ cell: Cell; path: Cell[] }> = [{ cell: startCell, path: [startCell] }];
        const visited = new Set<string>();
        const visitedCells: Cell[] = [];
        visited.add(`${startCell.row},${startCell.col}`);

        const directions = [
            [-1, 0], [1, 0], [0, -1], [0, 1]
        ];

        while (stack.length > 0) {
            const { cell, path } = stack.pop()!;

            if (cell.row === endCell.row && cell.col === endCell.col) {
                return { path, visited: visitedCells, found: true };
            }

            for (const [dr, dc] of directions) {
                const newRow = cell.row + dr;
                const newCol = cell.col + dc;
                const key = `${newRow},${newCol}`;

                if (
                    newRow >= 0 && newRow < rows &&
                    newCol >= 0 && newCol < cols &&
                    !visited.has(key) &&
                    grid[newRow][newCol].type !== 'obstacle'
                ) {
                    visited.add(key);
                    const newCell = grid[newRow][newCol];
                    visitedCells.push(newCell);
                    stack.push({ cell: newCell, path: [...path, newCell] });
                }
            }
        }

        return { path: [], visited: visitedCells, found: false };
    };

    const visualizePath = async () => {
        if (!start || !end) {
            alert('Please set both start and end points');
            return;
        }

        setIsVisualizing(true);
        clearPath();

        await new Promise(resolve => setTimeout(resolve, 100));

        const result = algorithm === 'bfs' ? bfs(start, end) : dfs(start, end);

        for (let i = 0; i < result.visited.length; i++) {
            const cell = result.visited[i];
            if (cell.type === 'empty') {
                await new Promise(resolve => setTimeout(resolve, 20));
                setGrid(prev => {
                const newGrid = [...prev];
                newGrid[cell.row][cell.col].type = 'visited';
                return newGrid;
                });
            }
        }

        if (result.found) {
        for (let i = 1; i < result.path.length - 1; i++) {
            const cell = result.path[i];
            await new Promise(resolve => setTimeout(resolve, 50));
            setGrid(prev => {
                const newGrid = [...prev];
                newGrid[cell.row][cell.col].type = 'path';
                return newGrid;
            });
        }
        } else {
            alert('No path found! The end point is unreachable.');
        }

        setIsVisualizing(false);
    };

    const clearPath = () => {
        setGrid(prev => {
            const newGrid = prev.map(row =>
                row.map(cell => ({
                ...cell,
                type: cell.type === 'visited' || cell.type === 'path' ? 'empty' : cell.type
                }))
            );
            return newGrid;
        });
    };

    const clearAll = () => {
        initializeGrid();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">Shortest Path Visualizer</h1>
                <p className="text-gray-600 text-center mb-6">{algorithm.toUpperCase()} Algorithm • Click to place points and obstacles</p>

                <ControlsComponent
                    rows={rows}
                    cols={cols}
                    algorithm={algorithm}
                    mode={mode}
                    isVisualizing={isVisualizing}
                    start={start}
                    end={end}
                    onRowsChange={setRows}
                    onColsChange={setCols}
                    onAlgorithmChange={setAlgorithm}
                    onModeChange={setMode}
                    onVisualize={visualizePath}
                    onClearPath={clearPath}
                    onClearAll={clearAll}
                />

                <GridComponent
                    grid={grid}
                    cols={cols}
                    isVisualizing={isVisualizing}
                    onCellClick={handleCellClick}
                />

                <div className="mt-6 bg-white rounded-lg shadow-lg p-4">
                    <div className="flex flex-wrap gap-4 justify-center text-sm">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-green-500 rounded"></div>
                            <span>Start</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-red-500 rounded"></div>
                            <span>End</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-gray-800 rounded"></div>
                            <span>Obstacle</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-blue-200 rounded"></div>
                            <span>Visited</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-yellow-400 rounded"></div>
                            <span>Path</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShortestPathVisualizer;
