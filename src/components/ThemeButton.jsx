import { Moon, Sun } from 'lucide-react'
import React, { useEffect, useState } from 'react'

const ThemeButton = () => {

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme || "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme])

  const handleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  }

  return (
    <div className='flex justify-end m-6'>
      
        <div onClick={handleTheme} className='flex gap-2 border-3 border-black dark:border-white rounded-xl w-fit py-lg-2.5 py-1.5 px-lg-6 px-3 items-center cursor-pointer'>
          {theme === "light" ? <Moon size={24} /> : <Sun className='text-white' size={24} />}
          <p className='font-semibold text-black dark:text-white text-lg-xl text-sm'>Switch to {theme === "light" ? "dark" : "light"} Mode</p>
        </div>

    </div>
  )
}

export default ThemeButton
