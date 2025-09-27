import React, { useContext, useEffect, useState } from "react";
import { PostContext } from "../Context/PostContext";
import PostCard from "../PostCard/PostCard";
import Loader from "../Loader/Loader";
import Addpost from "../Addpost/Addpost";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

 export default function Home() {
//   const [allPosts, setAllPosts] = useState([]);
//   const [isLoading, setIsLoading] = useState(true)
//   const { getAllPosts } = useContext(PostContext);

//   async function getPosts() {
//     let response = await getAllPosts();
// console.log(response);

//     setAllPosts(response.posts);
//     setIsLoading(false) ;
//   }


  // useEffect(() => {
  //   getPosts();
  // }, []);

function getAllPosts(){
let headers = {
      token: localStorage.getItem("userToken"),
    };
  return axios.get("https://linked-posts.routemisr.com/posts?limit=50&sort=-createdAt",{headers})
}

let {data,isLoading,isFetching,error,isError}=  useQuery({
queryKey:["allPosts"],
queryFn:getAllPosts,


  })
  return (
    <>
    {isError? <p className="text-red-500 text-xxl text-center">{error.message}</p>:""}
     {isLoading?<Loader/>:null}
    <Addpost />
<div className="container mx-auto">
  <div className="flex justify-center items-center">
    <div className="w-full">
          {data?.data?.posts.map((post)=><PostCard key={post._id} post={post}/>)}
    </div>

  </div>
</div> 
    </>

  );
}
