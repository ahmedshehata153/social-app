import { Avatar, Card } from "flowbite-react";
import { AiOutlineLike } from "react-icons/ai";
import { FaCommentAlt } from "react-icons/fa";
import { FaShare } from "react-icons/fa";
import { Link } from "react-router-dom";
import PostCommentHeader from "./postscommentsheader";
import AddComment from "../add/addcomment";

export default function Post({ postInfo, isDetails = false }) {
  const { createdAt, body, image, user, comments, _id } = postInfo;
  return (
    <>
      <Card className=" min-w-[300px] max-w-[300px] md:min-w-md md:max-w-md lg:min-w-xl lg:max-w-xl overflow-hidden mx-auto">
        {/* userInformation */}
        <PostCommentHeader
          user={{ ...user, body, createdAt }}
          id={_id}
          details={isDetails}
        />
        {/* post image and body */}

        <img alt="" src={image && image} className="w-full" />
        {/* post likes comments share */}
        <div className="flex justify-between pt-4">
          <AiOutlineLike className="text-2xl" />
          <div className="flex gap-2">
            <FaCommentAlt className="mt-1.5" />
            {comments.length}
          </div>
          <Link to={`/posts/${_id}`}>
            <FaShare className="text-2xl" />
          </Link>
        </div>
        {/* comments */}
        <div className="flex flex-col gap-y-2.5">
          {comments &&
            comments.length > 0 &&
            (isDetails ? (
              comments.map((comment) => {
                return (
                  <PostCommentHeader
                    key={comment._id}
                    user={{
                      ...comment.commentCreator,
                      body: comment.content,
                      createdAt: comment.createdAt,
                    }}
                    id={comment._id}
                    isComment={true}
                  />
                );
              })
            ) : (
              <PostCommentHeader
                user={{
                  ...comments[comments.length - 1].commentCreator,
                  body: comments[comments.length - 1].content,
                  createdAt: comments[comments.length - 1].createdAt,
                }}
                id={comments[0]._id}
                isComment={true}
              />
            ))}
          <AddComment post={_id} />
        </div>
      </Card>
    </>
  );
}
