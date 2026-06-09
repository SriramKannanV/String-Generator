import { Check } from 'lucide-react'
import React, { useCallback, useContext, useEffect, useState } from 'react'
import { StringContext } from '../StringContext'

const Controls = () => {

    const handleCheck = (getIndex) => {
        setControls((prevControls) => {
            return prevControls.map((item, index) => {
                if(getIndex === index){
                    return {...item, checked: !item.checked}
                } return item;
            })
        })  
    // console.log(getIndex);
    }

    const min = 0;
    const max = 150;

    const {setStr, length, setLength, controls, setControls, gen, setGen} = useContext(StringContext);

    const stringGenerator = useCallback(() => {
        let charPool = "";

        if(controls[0].checked){
            charPool += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        }
        if(controls[1].checked){
            charPool += "abcdefghijklmnopqrstuvwxyz";
        }
        if(controls[2].checked){
            charPool += "0123456789";
        }
        if(controls[3].checked){
            charPool += "!@#$%^&*";
        }

        if (!charPool) return;

        let str = "";

        for (let i = 0; i < length; i++) {
            let charIndex = Math.floor(Math.random() * charPool.length);
            str += charPool.charAt(charIndex);
        }
        setStr(str);
    }, [controls, length])

    const handleGenerateClick = () => {
        setGen(true);
        stringGenerator();
    }

    useEffect(() => {
        if(gen){
            stringGenerator();
        }
    }, [controls, length, gen])

  return (
    <div className='mt-4'>
      
        <div>
            <h1 className='dark:text-white text-Midnight-Blue text-xl font-medium mb-4'>Customize</h1>

            <div className='w-full'>
                <div>
                    <input 
                        type="range"
                        className='w-full h-2 bg-Gray rounded-3xl appearance-none cursor-pointer accent-Green slider-thumb'
                        min={min}
                        max={max}
                        value={length}
                        onChange={(e) => setLength(e.target.value)}
                    />
                    <div>
                        <span className='dark:text-white text-Midnight-Blue'>{length}</span>
                    </div>
                </div>
            </div>

            <div className='flex md:justify-between flex-wrap gap-x-8 gap-y-4 lg:gap-0 mt-4 mt-lg-12 dark:text-white text-Midnight-Blue text-sm'>
                {controls.map((item, index) => {
                   return <div onClick={() => handleCheck(index)} className='flex gap-1 items-center cursor-pointer' key={index}>
                    <div className='h-6 w-6 border rounded-sm'>{item.checked && <Check />}</div>
                    <p className='hover:text-shadow-Green/50 hover:text-shadow-sm transition-all'>{item.text}</p>
                   </div>
                })}
            </div>

            <button onClick={handleGenerateClick} 
            className='h-12 w-full mt-8 bg-Green text-Off-White dark:text-Midnight-Blue rounded-md flex justify-center gap-2 text-xl font-bold items-center cursor-pointer hover:shadow-Midnight-Blue/50 hover:shadow-md hover:bg-Midnight-Blue dark:hover:bg-Off-White transition-all'>Generate</button>
        </div>

    </div>
  )
}

export default Controls
