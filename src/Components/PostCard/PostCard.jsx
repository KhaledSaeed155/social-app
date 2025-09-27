import { use, useContext, useEffect, useState } from "react";
import p1 from "../../assets/p1.jpg";
import defphoto from "../../assets/defphoto.jpg";
import { Link } from "react-router-dom";
import { PostContext } from "../Context/PostContext";
import { IoIosCloseCircle } from "react-icons/io";
import moment from "moment";

export default function PostCard({ post, callBack }) {
  const [showComments, setShowComments] = useState(false);
  const [commentNum, setCommentNum] = useState(1);
  const [commentContent, setCommentContent] = useState("");
  let { addComment, deletePost } = useContext(PostContext);
  const [comments, setComments] = useState([]);
  console.log(commentContent);
  useEffect(() => {
    setComments(post.comments);
  }, []);
  async function handleAddComment(e) {
    e.preventDefault();
    let response = await addComment({
      content: commentContent,
      post: post._id,
    });
    console.log(response, "comments");
    setComments(response);
  }
  async function handleDeletePost(id) {
    let response = await deletePost(id);
    console.log(response, "deleted");
    callBack();
  }                               
  return (
    <div className="card bg-base-100 shadow-md p-4 max-w-xl mx-auto my-6 relative overflow-hidden">
      <button
        className="  text-center absolute top-0 right-0 cursor-pointer rounded-full"
        onClick={() => document.getElementById("my_modal_1").showModal()}
      >
             <IoIosCloseCircle size={30} />
      </button>
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Hello!</h3>
          <p className="py-4">
      Are you Sure you want to delete this post!
          </p>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button  onClick={()=>handleDeletePost(post._id)} className="btn me-4">Delete </button>
               <button className="btn">Close</button>
          

            </form>
          </div>
        </div>
      </dialog>
      <Link to={`/postDetails/${post._id}`}>
        <div className="flex items-center gap-3 mb-3">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src={post.user.photo} alt="User" />
            </div>
          </div>
          <div>
            <p className="font-bold">{post?.user?.name}</p>
            <p className="text-sm text-gray-400">{moment(post.createdAt).calendar()}</p>
          </div>
        </div>

        <p className="mb-3">{post.body}</p>

        <img
          src={post.image ? post.image : defphoto}
          className="rounded-lg mb-4 w-full  h-[400px]"
          alt="Post"
        />
      </Link>

      <div className="flex gap-3 text-sm text-gray-500">
        <button className="btn btn-ghost btn-sm">👍 Like</button>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setShowComments(!showComments)}
        >
          💬 Comment {comments.length}
        </button>
        <button className="btn btn-ghost btn-sm">↪️ Share</button>
      </div>

      {/* Toggle Comments Section */}
      {showComments && (
        <div className="mt-4">
          {/* Existing Comments */}
          <div>
            {comments.slice(0, commentNum).map((comment) => (
              <div
                key={comment._id}
                className="mb-2 flex justify-between gap-3 items-center"
              >
                <div className="">
                  <div className=" avatar">
                    <div className="w-8 h-8 rounded-full ">
                      <img
                        src={
                          comment?.commentCreator?.photo.includes("undefined")
                            ? p1
                            : comment.commentCreator.photo
                        }
                        alt={comment?.commentCreator?.name}
                      />
                    </div>
                  </div>
                  <p>{comment?.commentCreator?.name}</p>
                </div>
                <div className="chat-bubble w-full ">{comment.content}</div>
              </div>
            ))}
            {comments.length > commentNum && ( //3shan mzwdsh el counter aktr mn 3dad el commentat
              <div className="text-center pb-4">
                <button
                  className="btn btn-outline "
                  onClick={() => {
                    setCommentNum(commentNum + 1);
                  }}
                >
                  Show more
                </button>
              </div>
            )}
          </div>

          {/* New Comment Input */}
          <form
            onSubmit={(e) => handleAddComment(e)}
            className="flex  gap-5 content-between items-center"
          >
            <input
              type="text"
              value={commentContent}
              onInput={(e) => setCommentContent(e.target.value)}
              name="content"
              placeholder="Write a comment..."
              className="input input-bordered w-full"
            />
            <button className="px-3 py-2 bg-blue-400 text-white rounded-xl">
              Add
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
