import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { createComment, deleteComment, getComments, updateComment } from '../../services/api/Comments';

export default function CommentsSection(props) {
    const [comments, setComments] = useState([]);
    const [visibleComments, setVisibleComments] = useState(5); // Number of comments to show initially
    const loggedUser = Number(Cookies.get('userId'));
    //alert(JSON.stringify(loggedUser));
    const [newComment, setNewComment] = useState('');
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [commentToDelete, setCommentToDelete] = useState(null);
    const [editingComment, setEditingComment] = useState(null);
    const [updatedComment, setUpdatedComment] = useState('');

    useEffect(() => {
        fetchComments();
    }, [props.blogId]);

    async function fetchComments() {
        try {
            const response = await getComments(props.blogId);
            setComments(response.data.comments);
            //alert(JSON.stringify(response.data.comments))
        } catch (error) {
            console.log(error);
        }
    }

    const handleCreateComment = async (e) => {
        e.preventDefault();
        try {
            const data = {
                content: newComment,
                blogId: props.blogId
            };
            const response = await createComment(data);
            if (response.status === 201) {
                fetchComments();
                setNewComment('');
            }
        } catch (error) {
            console.log(error);
            toast.error('Failed to add comment.');
        }
    };

    const handleDeleteComment = async () => {
        try {
            const data = {
                blogId: props.blogId,
                commentId: commentToDelete
            };
            const response = await deleteComment(data);
            if (response.status === 200) {
                setShowDeleteModal(false);
                fetchComments();
                setCommentToDelete(null);
                toast.success('Comment deleted successfully!');
            }
        } catch (error) {
            console.log(error);
            toast.error('Failed to delete comment.');
        }
    };

    const handleUpdateComment = async (e) => {
        e.preventDefault();
        try {
            const data = {
                id: editingComment.id,
                content: updatedComment
            };
            const response = await updateComment(data);
            if (response.status === 200) {
                fetchComments();
                setEditingComment(null);
                setUpdatedComment('');
                toast.success('Comment updated successfully!');
            }
        } catch (error) {
            console.log(error);
            toast.error('Failed to update comment.');
        }
    };

    const openDeleteModal = (commentId) => {
        setCommentToDelete(commentId);
        setShowDeleteModal(true);
    };

    const closeDeleteModal = () => {
        setShowDeleteModal(false);
        setCommentToDelete(null);
    };

    const startEditingComment = (comment) => {
        setEditingComment(comment);
        setUpdatedComment(comment.comment);
    };

    const cancelEditing = () => {
        setEditingComment(null);
        setUpdatedComment('');
    };

    const handleShowMoreComments = () => {
        setVisibleComments(prevVisibleComments => prevVisibleComments + 5);
    };

    return (
        <>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg lg:text-2xl font-bold text-gray-900">Discussion ({comments.length})</h2>
            </div>
            <form className="mb-6" onSubmit={handleCreateComment}>
                <div className="py-2 px-4 mb-4 bg-white rounded-lg rounded-t-lg border border-gray-800">
                    <label htmlFor="comment" className="sr-only">Your comment</label>
                    <textarea
                        id="comment"
                        rows="6"
                        className="px-0 w-full text-sm text-gray-900 border-0 focus:ring-0 focus:outline-none dark:text-black dark:placeholder-gray-400"
                        placeholder="Write a comment..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="inline-flex items-center py-2.5 px-4 text-xs font-medium text-center text-white bg-blue-700 rounded-lg focus:ring-4 focus:ring-primary-200 dark:focus:ring-primary-900 hover:bg-primary-800"
                >
                    Post comment
                </button>
            </form>
            {comments.length === 0 && (
                <p className="text-gray-700">No comments available.</p>
            )}
            {comments.length > 0 && (
                <div className="space-y-4">
                    {comments.slice(0, visibleComments).map((comment, index) => (
                        <div key={index} className="flex">
                            <div className="flex-shrink-0 mr-3">
                                <img
                                    className="mt-2 rounded-full w-8 h-8 sm:w-10 sm:h-10"
                                    src="https://images.unsplash.com/photo-1604426633861-11b2faead63c?ixid=MXwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80"
                                    alt="profile_picture"
                                />
                            </div>
                            <div className="flex-1 border rounded-lg px-4 py-2 sm:px-6 sm:py-4 leading-relaxed">
                                <strong>{comment.reader.username}</strong> <br /> <span className="text-xs text-gray-400">{comment.content}</span>
                                {editingComment && editingComment.id === comment.id ? (
                                    <form onSubmit={handleUpdateComment}>
                                        <textarea
                                            className="mt-2 w-full border border-gray-300 rounded px-3 py-2"
                                            value={updatedComment}
                                            onChange={(e) => setUpdatedComment(e.target.value)}
                                            required
                                        />
                                        <div className="flex justify-end mt-2">
                                            <button
                                                type="button"
                                                onClick={cancelEditing}
                                                className="mr-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-1 px-4 rounded"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-1 px-4 rounded"
                                            >
                                                Update
                                            </button>
                                        </div>
                                    </form>
                                ) : (
                                    <p className="text-sm">{comment.comment}</p>
                                )}
                                <div>
                                    {comment.userId == loggedUser && !editingComment && (
                                        <div className="mt-2">
                                            <button
                                                onClick={() => startEditingComment(comment)}
                                                className="mr-4 text-blue-700 italic"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => openDeleteModal(comment.id)}
                                                className="text-red-400 italic"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                    {visibleComments < comments.length && (
                        <button
                            onClick={handleShowMoreComments}
                            className="text-blue-500 hover:text-blue-700"
                        >
                            See more comments
                        </button>
                    )}
                </div>
            )}
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4">Confirm Deletion</h2>
                        <p className="mb-4">Are you sure you want to delete this comment?</p>
                        <div className="flex justify-end">
                            <button
                                onClick={closeDeleteModal}
                                className="mr-4 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleDeleteComment}
                                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <ToastContainer />
        </>
    );
}
