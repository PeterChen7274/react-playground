import './dice.css'

interface DiceProps {
    v: number;
    selected: boolean; // Changed from 'select' to match usage
    onToggle: () => void;
}

export function Dice({ v, selected, onToggle }: DiceProps) {
    return (
        <button 
            onClick={onToggle} 
            className={!selected ? "dice-base" : "is-active"}
        >
            {v}
        </button>
    );
}