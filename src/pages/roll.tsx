import { useEffect, useRef, useState } from 'react';
import {Dice} from '../components/dice'
import { useNavigate } from 'react-router-dom';

export function Roll() {
    const [size, setSize] = useState(2);
    const createArray = (n: number) => {
      return Array.from({ length: n }, (_, index) => ({id: index, value: Math.floor(Math.random() * 6) + 1, isSelected: false}));
    };
    const [dice, setDice] = useState(createArray(size));

    const toggleSelect = (id: number) => {
      setDice(prev => prev.map(d => 
        d.id === id ? { ...d, isSelected: !d.isSelected } : d
      ));
    };

    const changeSize = (event: React.ChangeEvent<HTMLInputElement>) => {
      setSize(parseInt(event.target.value));
    }

    const navigate = useNavigate();

    const reroll = () => {
      const new_l = dice.map(d => 
        d.isSelected ? d : { ...d, value: Math.floor(Math.random() * 6) + 1 }
      );
      let won = true;
      for (let i = 1; i < size; i ++) {
        if (new_l[i].value != new_l[0].value) {
          won = false;
          break
        }
      }
      if (won) {
        navigate(`/win/${new_l[0].value * size}`);
      }
      setDice(new_l);
    };

    useEffect(reroll, []);

    const pushChange = () => {
      setDice(createArray(size));
    }

    return (
      <>
      <p> set size to <input type="number" value={size} onChange={changeSize}></input> <button onClick={pushChange}> set </button> </p>
        {dice.map(d => (
          <Dice 
            key={d.id} 
            v={d.value} 
            selected={d.isSelected} 
            onToggle={() => toggleSelect(d.id)} 
          />
        ))}
        <button onClick={reroll}>Reroll</button>
      </>
    );
}

