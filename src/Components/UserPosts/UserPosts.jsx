import React, { useContext, useEffect, useState } from "react";
import { PostContext } from "../Context/PostContext";
import Addpost from "../Addpost/Addpost";
import PostCard from "../PostCard/PostCard";
import Loader from "../Loader/Loader"

export default function UserPosts() {
  let { getUserData, getUserPosts } = useContext(PostContext);
  const [userPosts, setUserPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true) ;



async function getUserPostData() {
    let response = await getUserData();
    let data = await getUserPosts(response._id);
    setUserPosts(data);
    console.log(userPosts, "userposts array");
    
    setIsLoading(false);
    console.log(response);
  }



  useEffect(() => {
    getUserPostData();
  }, []);

  

  return (
<>
{isLoading?<Loader/>:null}
 <div className="container mx-auto">
  <Addpost callBack={getUserPostData}/>
  <h2>user posts</h2>
   <div className="flex justify-center items-center">
     <div className="w-full">
     {userPosts?.map((post)=><PostCard callBack={getUserPostData} key={post._id} post={post} />)}
     </div>
 
   </div>
 </div>
</>

  );




}