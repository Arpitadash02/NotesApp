import React, { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';

const ViewPaste = () => {

  const {id}=useParams();
  const allPastes=useSelector((state)=>state.paste.pastes);
  const paste=allPastes.filter((p)=>p._id===id)[0];
  console.log("Final Paste: ",paste);

  return (
    <div>
      <div className='flex flex-row gap-7 place-content-between'>
      <input className='p-2 mt-2 rounded-2xl bg-black w-[100%] pl-5'
        type="text"
        placeholder='Enter the title'
        value={paste.title}
        disabled
        onChange={(e)=>setTitle(e.target.value)}
      />

      {/* <button onClick={createPaste}
       className='p-2 mt-2 rounded-2xl'>
        {
            pasteId? "Update My Paste"
            :
            "Create My Paste"
        }
      </button> */}

    </div>

    <div className='mt-8'>
        <textarea 
        className='rounded-2xl min-w-[500px] p-4 bg-black '
        value={paste.content}
        placeholder='Enter your content here'
        disabled
        onChange={(e)=>setValue(e.target.value)}
        rows={20}
        />

    </div>

    </div>
  )
}

export default ViewPaste
