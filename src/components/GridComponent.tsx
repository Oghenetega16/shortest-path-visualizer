interface Cell {
    row: number;
    col: number;
    type: CellType;
}

type CellType = 'empty' | 'start' | 'end' | 'obstacle' | 'visited' | 'path';

interface GridProps {
    grid: Cell[][];
    cols: number;
    isVisualizing: boolean;
    onCellClick: (row: number, col: number) => void;
}

const Grid: React.FC<GridProps> = ({ grid, cols, isVisualizing, onCellClick }) => {
    const getCellColor = (type: CellType): string => {
        switch (type) {
            case 'start': return 'bg-green-500';
            case 'end': return 'bg-red-500';
            case 'obstacle': return 'bg-gray-800';
            case 'visited': return 'bg-blue-200';
            case 'path': return 'bg-yellow-400';
            default: return 'bg-white border border-gray-300';
        }
    };

    return (
        <div className="bg-white rounded-lg shadow-lg p-6 overflow-auto">
            <div className="inline-block">
                <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
                    {grid.map((row, rowIdx) =>
                        row.map((cell, colIdx) => (
                        <div
                            key={`${rowIdx}-${colIdx}`}
                            onClick={() => !isVisualizing && onCellClick(rowIdx, colIdx)}
                            className={`w-8 h-8 cursor-pointer transition-all duration-200 ${getCellColor(cell.type)} hover:opacity-80`}
                            title={`(${rowIdx}, ${colIdx})`}
                            role="button"
                            tabIndex={0}
                            aria-label={`Cell at row ${rowIdx}, column ${colIdx}, type: ${cell.type}`}
                        />
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Grid;