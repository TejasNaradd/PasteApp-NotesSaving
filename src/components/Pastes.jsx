import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {removeFromPastes} from "../redux/pasteSlice"
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import calendarIcon from "../assets/calendar.svg"
const Pastes = () => {
   const pastes=useSelector((state)=>state.paste.pastes);
   const dispatch=useDispatch();
   const [searchTerm,setSearchTerm]=useState('')
   const filteredData=pastes.filter(
  (paste)=>paste.title.toLowerCase().includes(searchTerm.toLowerCase())
   );

   function handleDelete(pasteId){
    dispatch(removeFromPastes(pasteId))
   }
   function handleShare(paste) {
  if (navigator.share) {
    navigator.share({
      title: paste.title,
      text: paste.content,
      url: window.location.href,  // or a specific link to the paste
    })
  } else {
    alert("Sharing is not supported in your browser.");
  }
}

  return (
    <div>
      <input className='p-2 rounded-2xl min-w-[600px] mt-5'
      type="search"
      placeholder='Search Here' 
      value={searchTerm}
      onChange={(e)=>setSearchTerm(e.target.value)}/>
      <div className='flex flex-col gap-5 mt-5'>
      {
        filteredData.length>0 && filteredData.map(
          (paste)=>{
            return(
              <div key={paste?._id} className='border'>
                <div className='p-5'>
                  {paste.title}
                </div>
                <div>
                  {paste.content}
                </div>
                <div className='flex flex-row gap-5 place-content-evenly m-5'>
                    <button>
                      <Link className='text-white hover:text-gray-300' to={`/?pasteId=${paste?._id}`}>Edit
                      </Link>
                    </button>
                    <button>
                      <Link className='text-white hover:text-gray-300' to={`/pastes/${paste?._id}`}>
  View
</Link>

                      </button>
                    <button className='hover:text-gray-300' onClick={()=>handleDelete(paste?._id)}>Delete</button>
                    <button className='hover:text-gray-300' onClick={()=>{
                      navigator.clipboard.writeText(paste?.content)
                      toast.success("Copied to Clipboard")
                    }}>Copy</button>
                    <button className='hover:text-gray-300' onClick={handleShare}>Share</button>
                </div>
                <div className='flex flex-row place-content-center justify-center gap-3 p-5'>
                  <img src={calendarIcon} alt="Calendar" className="dark:invert h-5"/>
                  {paste.createdAt}
                </div>
              </div>
            )
          }
        )
      }
      </div>
    </div>
  )
}

export default Pastes