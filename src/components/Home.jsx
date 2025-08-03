import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import {useDispatch, useSelector} from "react-redux"
import {updateToPastes,addToPastes} from "../redux/pasteSlice"
import {FormatedDate} from "../../utils/FormatedDate"


const Home = () => {
  const [title,setTitle]=useState('');
  const [value,setValue]=useState('');
  const [searchParams,setSearchParams]=useSearchParams('');
  const pasteId =searchParams.get('pasteId');
  const dispatch=useDispatch();
  const allPaste=useSelector((state)=>state.paste.pastes);

  useEffect(() => { 
    if(pasteId){
      const paste=allPaste.find((p)=>p._id === pasteId)
      setTitle(paste.title)
      setValue(paste.content)
    }
  }, [pasteId])
  

  function createPaste(){
    const paste={
      title:title,
      content:value,
      _id:pasteId || Date.now().toString(36),
      createdAt: FormatedDate(new Date().toISOString()),
    }

    // console.log(formatted)

    if(pasteId){
      //update
      dispatch(updateToPastes(paste));
    }
    else{
      //add
      dispatch(addToPastes(paste));
    }
    //after creation or updation empty it
    setTitle('');
    setValue('');
    setSearchParams({});

  }

  
  return (
    <div>
    <div className='flex flex-row gap-8 place-content-between'>
      <input
      className='p-1 w-[66%] rounded-2xl mt-3 pl-4'
      type="text"
      placeholder='Enter title here' 
      value={title}
      onChange={(e)=>setTitle(e.target.value)}/>
      <button onClick={createPaste}
       className='p-2 rounded-2xl mt-3'>
      {
        pasteId ? "Update Paste" : "Create My Paste"
      }
      </button>
    </div>
    <div className='mt-8'>
      <textarea
      className='rounded-2xl mt-4 min-w-[500px] p-4'
        value={value}
        placeholder='Enter Content Here'
       onChange={(e)=>setValue(e.target.value)}
       rows={18}
      />

  
    </div>
    </div>

  )
}

export default Home