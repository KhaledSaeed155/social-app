import axios from "axios";
import { createContext } from "react";
import toast from "react-hot-toast";

export let PostContext = createContext();
export default function PostContextProvider({ children }) {
  // async function getAllPosts() {
  //   let headers = {
  //     token: localStorage.getItem("userToken"),
  //   };
  //   console.log("token", headers.token);

  //   try {
  //     let { data } = await axios.get(
  //       `https://linked-posts.routemisr.com/posts?limit=50&sort=-createdAt`,
  //       {
  //         //to get posts data from api , you should send token as header

  //         headers,
  //       }
  //     );

  //     return data;
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  async function getSinglePost(id) {
    let headers = {
      token: localStorage.getItem("userToken"),
    };
    console.log("token", headers.token);

    try {
      let { data } = await axios.get(
        `https://linked-posts.routemisr.com/posts/${id}`,
        {
          //to get posts data from api , you should send token as header

          headers,
        }
      );

      return data.post;
    } catch (error) {
      console.log(error);
    }
  }

  async function getUserData() {
    let headers = {
      token: localStorage.getItem("userToken"),
    };
    console.log("token", headers.token);

    try {
      let { data } = await axios.get(
        `https://linked-posts.routemisr.com/users/profile-data`,
        {
          //to get posts data from api , you should send token as header

          headers,
        }
      );

      return data.user;
    } catch (error) {
      console.log(error);
    }
  }

  async function getUserPosts(id) {
    let headers = {
      token: localStorage.getItem("userToken"),
    };
    console.log("token", headers.token);

    try {
      let { data } = await axios.get(
        `https://linked-posts.routemisr.com/users/${id}/posts?`,
        {
          //to get posts data from api , you should send token as header

          headers,
        }
      );
      console.log(data);
      return data.posts;
    } catch (error) {
      console.log(error);
    }
  }

  async function addComment(body) {
    let headers = {
      token: localStorage.getItem("userToken"),
    };
    console.log("token", headers.token);

    try {
      let { data } = await axios.post(
        `https://linked-posts.routemisr.com/comments`,
        body,
        {
          //to get posts data from api , you should send token as header

          headers,
        }
      );

      console.log(data, "addcomment");

      toast.success("Comment Added successfully !");
      return data.comments;
    } catch (error) {
      console.log(error);
      toast.error("Comment failed !");
    }
  }

  async function addPosts(formData) {
    let headers = {
      token: localStorage.getItem("userToken"),
    };
    console.log("token", headers.token);

    try {
      let { data } = await axios.post(
        `https://linked-posts.routemisr.com/posts`,
        formData,
        {
          //to get posts data from api , you should send token as header

          headers,
        }
      );

      console.log(data, "addPosts");

      toast.success("Post Added successfully !");
      return data.post;
    } catch (error) {
      console.log(error);
      toast.error("Post failed !");
    }
  }

  async function deletePost(id) {
    let headers = {
      token: localStorage.getItem("userToken"),
    };
    console.log("token", headers.token);

    try {
      let { data } = await axios.delete(
         `https://linked-posts.routemisr.com/posts/${id}`,

        {
          //to get posts data from api , you should send token as header

          headers,
        }
      );

      console.log(data, "deletedpost");

      toast.success("Post deleted successfully !");
      return data;
    } catch (error) {
      console.log(error);
      toast.error("cannot delete this post !");
    }
  }

  return (
    <PostContext.Provider
      value={{
        addPosts,
        addComment,
       
        getUserPosts,
        getSinglePost,
        getUserData,
        deletePost,
      }}
    >
      {children}
    </PostContext.Provider> //value eli b3mlha share ashan kolo yshofha
  );
}
