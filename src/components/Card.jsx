import { Code, Copy, TrashIcon } from 'lucide-react'
import React, { useContext, useState } from 'react'
import Controls from './Controls.jsx'
import { StringContext } from '../StringContext.jsx'

const Card = () => {

  const {str, setStr, length, setLength, controls, setControls, setGen} = useContext(StringContext);
  const [copy, setCopy] = useState(false);

  const handleCopy = async (text) => {
    if (str == "") {
      alert("Nothing to Copy")
    } else {
      try {
        await navigator.clipboard.writeText(text);
        setCopy(true);
        setTimeout(() => {
          setCopy(false);
        }, 2000);
      } catch (error) {
        console.log("Failed to copy text", error);
      }
    }
  }

  const clearBtn = () => {
    setControls((prev) => {
      return prev.map((item) => {
        return {...item, checked: false}
      }) 
    })
  }

  const handleClear = () => {
    const isAnyCheckboxChecked = controls.some(item => item.checked === true);

    if(!str == "" || !length == "" || isAnyCheckboxChecked){
      setStr("");
      setLength(0);
      clearBtn();
      setGen(false);
    }
  }

  return (
    <div className='flex justify-center my-10 mx-4 mx-lg-0'>
      
      <div className='h-fit lg:w-150 w-full bg-gray-100 dark:bg-Blue p-4 rounded-2xl shadow-xl border border-slate-300 dark:border-slate-50/15'>
        <div className='flex gap-2 text-Midnight-Blue dark:text-Off-White mb-8'>
          <h1 className='font-semibold text-3xl'>String Generator</h1>
          <Code size={40} />
        </div>

        <textarea defaultValue={str} className='w-full h-40 bg-slate-300 dark:bg-Midnight-Blue resize-none outline-none p-4 rounded-xl text-Midnight-Blue dark:text-Gray font-Mono text-xl tracking-wider mb-4' placeholder='Your String...'></textarea>
        
        <div className='flex justify-end gap-4'>
          <button onClick={() => handleCopy(str)} className='h-12 w-40 bg-Green text-Off-White dark:text-Midnight-Blue rounded-md flex justify-center gap-2 text-xl font-bold items-center cursor-pointer hover:shadow-Midnight-Blue/50 hover:shadow-md hover:scale-105 hover:bg-Midnight-Blue dark:hover:bg-Off-White transition-all'><Copy size={22} />{copy ? "Copied!" : "Copy"}</button>
          <button onClick={handleClear} className='h-12 w-40 bg-Green text-Off-White dark:text-Midnight-Blue rounded-md flex justify-center gap-2 text-xl font-bold items-center cursor-pointer hover:shadow-Midnight-Blue/50 hover:shadow-md hover:scale-105 hover:bg-Midnight-Blue dark:hover:bg-Off-White transition-all'><TrashIcon size={22} />Clear</button>
        </div>

        <Controls />
      </div>

    </div>
  )
}

export default Card
