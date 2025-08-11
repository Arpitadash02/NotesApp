import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToPastes, updateToPastes } from '../redux/pasteSlice';
import { FormatDate } from '../utils/formatDate';

const Home = () => {
    const [title, setTitle]= useState("");
    const [value, setValue]=useState('');
    const [searchParams, setSearchParams]= useSearchParams();
    const pasteId = searchParams.get("pasteId");
    const dispatch=useDispatch();
    const allPastes=useSelector((state)=>state.paste.pastes);

    useEffect(()=>{
      console.log("inside use effect");
      if(pasteId){
        const paste=allPastes.find((p)=>p._id===pasteId);
        console.log("Page Found");
        if(paste){
          setTitle(paste.title);
          setValue(paste.content);
        }
      }
    },[pasteId])

    function createPaste(){
        const paste={
            title: title,
            content: value,
            _id: pasteId||
            Date.now().toString(36),
            createAt: FormatDate(new Date())
        }
        if(pasteId){
            //update
            dispatch(updateToPastes(paste));
        }else{
            //create
            dispatch(addToPastes(paste));
        }
        //after creation or updation
        setTitle('');
        setValue('');
        setSearchParams({});
    }

  return (
    <div>
        <div className='flex flex-row gap-7 place-content-between'>
      <input className='p-2 mt-2 rounded-2xl bg-black w-[62%] pl-5'
        type="text"
        placeholder='Enter the title'
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <button onClick={createPaste}
       className='p-2 mt-2 rounded-2xl'>
        {
            pasteId? "Update My Paste"
            :
            "Create My Paste"
        }
      </button>

    </div>

    <div className='mt-4'>
        <textarea 
        className='rounded-2xl min-w-[500px] p-4 bg-black '
        value={value}
        placeholder='Enter your content here'
        onChange={(e)=>setValue(e.target.value)}
        rows={20}
        />

    </div>

    </div>
  )
}

export default Home
