import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { PostContext } from '../Context/PostContext';
import PostCard from '../PostCard/PostCard';


export default function PostDetails() {
  let {id} =useParams();
  const [singlePost, setSinglePost] = useState(null) ;
  const [isLoading, setIsLoading] = useState(true) ;

  let {getSinglePost}=useContext(PostContext);    
  async function getPostDetails(id) {
    let response=await getSinglePost(id);
    setSinglePost(response);
    setIsLoading(false);
    console.log(response);
    
  }
  useEffect(()=>{
    getPostDetails(id);
  },[])
  return (
    <div className='container'>
      <div className="flex">
        {isLoading ? (
        <p>Loading...</p>
      ) : singlePost ? (
        <PostCard post={singlePost} />
      ) : (
        <p>Post not found</p>
      )}
      </div>
      
    </div>
  )
}
