import React, { useContext, useState } from "react";
import { PostContext } from "../Context/PostContext";

export default function Addpost({ callBack }) {
  let { addPosts } = useContext(PostContext);
  const [isLoading, setIsLoading] = useState(false);

  async function handleAddPost(e) {
    setIsLoading(true);
    e.preventDefault();
    let formData = new FormData();
    let caption = e.target.body.value;
    let image = e.target.image.files[0];
    formData.append("body", caption);
    formData.append("image", image);

    let response = await addPosts(formData);
    console.log(response);
    callBack();
    setIsLoading(false);
  }
  return (
    <div className="container w-xl mx-auto">
      <h2 className="text-3xl text-blue-800 my-5">Add post</h2>
      <form onSubmit={(e) => handleAddPost(e)}>
        <input
          name="body"
          type="text"
          placeholder="Name"
          className="input input-neutral w-full"
        />
        <input
          name="image"
          type="file"
          placeholder="insert your image"
          className="input input-neutral w-full my-3"
        />
        {isLoading ? (
          <button className="btn btn-primary rounded-xl">Loading...</button>
        ) : (
          <button className="btn btn-primary rounded-xl">Add Post</button>
        )}
      </form>
    </div>
  );
}
