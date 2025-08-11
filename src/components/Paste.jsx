import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPastes } from '../redux/pasteSlice';
import toast from 'react-hot-toast';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  FacebookShareCount,
  WhatsappShareButton,
  TwitterShareButton,
  RedditShareCount,
  EmailShareButton,
  LinkedinShareButton,
} from "react-share";

const Paste = () => {
  
  const navigate=useNavigate();
  const pastes=useSelector((state)=>state.paste.pastes);
  const [searchTerm, setSearchTerm]=useState("");
  const dispatch=useDispatch();
  const filterData=pastes.filter((paste)=> paste.title.toLowerCase().includes
    (searchTerm.toLowerCase())
  );

  function handleDelete(pasteId){
    dispatch(removeFromPastes(pasteId));
  }


  return (
    <div>
      <input className='p-2 pl-5 rounded-2xl min-w-[600px] mt-5 mb-3
        bg-black' 
        type="search"
        placeholder='search here'
        value={searchTerm}
        onChange={(e)=>setSearchTerm(e.target.value)}
      />
      <div className='flex flex-col gap-5 mt-5'>
        {
          filterData.length >0 &&
          filterData.map(
            (paste)=>{
              return(
                <div className='border p-2 rounded-xl bg-[#a37009] w-[600px] min-h-[150px]'
                 key={paste?._id}>
                  <div className="font-semibold mb-1 text-black text-lg truncate" title={paste.title}>
                    {paste.title}
                  </div>
                  <div className="text-gray-800 truncate" title={paste.content}>
                    {paste.content}
                  </div>
                  <div className='flex
                  flex-row mt-1 gap-4 place-content-evenly'>
                    <button onClick={()=> navigate(`/?pasteId=${paste?._id}`)}>
                      Edit
                    </button>
                    <button onClick={() => handleDelete(paste?._id)}>
                      Delete
                    </button>
                    <button onClick={()=> navigate(`/pastes/${paste?._id}`)}>
                      View
                    </button>
                    <button onClick={()=>{
                      navigator.clipboard.writeText(paste?.content)
                      toast.success("copied to clipboard!")
                    }}>
                      Copy
                    </button>
                    {/* Homework */}
                    <button
                      onClick={()=>{
                        const shareUrl=`${window.location.origin}/pastes/${paste?._id}`;
                        if(navigator.share){
                          navigator.share({
                            title:paste?.title,
                            text:paste?.content,
                            url:shareUrl,
                          }).catch(err=>console.error("Share failed: ",err));
                        }else{
                          toast.error("Sharing not supported in this browser");
                        }
                      }}
                    >
                      Share
                    </button>
                  </div>
                  <div className="text-xs text-black font-bold mt-2">{paste.createAt}</div>
                </div>
              )
            }
          )
        }
      </div>
    </div>
  )
}

export default Paste
