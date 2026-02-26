// create a hook for the debounced call

import { useState, useEffect, memo } from 'react';


export function setDebounced(value, delay = 500)
{
 const [debouncedValue, setDebouncedValue ] = useState(value)

 useEffect(() =>{
  const id  = setTimeout(() =>{
        setDebouncedValue(value)
    },delay)
    return () => clearTimeout(id);
 },[value,delay])

 return debouncedValue;
}


// create a customized Hook for react

export function debouncedCode(item, delay = 400)
{
    const [ debounced, setDebounced ] = useState(item)

    useEffect(() =>{
        const id = setTimeout(() =>{
            setDebounced(item)
        },delay)
        return () => clearTimeout(id)
    },[item,delay])

    return debounced;
}