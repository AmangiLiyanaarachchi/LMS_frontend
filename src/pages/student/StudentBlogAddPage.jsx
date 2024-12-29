import { useState, useEffect, useRef } from 'react';
import MediumEditor from 'medium-editor';
import StudentDashboardLayout from '../../layouts/StudentDashboardLayout';
import { storage } from '../../config/firebase';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import 'medium-editor/dist/css/medium-editor.css';
import 'medium-editor/dist/css/themes/default.css';
import {createBlog} from '../../services/api/BlogsService'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function StudentBlogPage() {
    const contentRef = useRef(null);
    const [blogTitle, setBlogTitle] = useState('');
    const [editorContent, setEditorContent] = useState('');
    const [uploadFile, setUploadFile] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);
    const [isImageSelected, setIsImageSelected] = useState(false);
    const [isValidImage, setIsValidImage] = useState(true); // Initially set to true for skeleton

    useEffect(() => {
        if (contentRef.current) {
            const editor = new MediumEditor(contentRef.current, {
                toolbar: {
                    buttons: [
                        'bold',
                        'italic',
                        'underline',
                        'anchor',
                        'quote'
                    ]
                },
                placeholder: {
                    text: 'Write your story...',
                    hideOnClick: false
                }
            });

            // Subscribe to changes in editor content
            editor.subscribe('editableInput', () => {
                const content = editor.getContent();
                setEditorContent(content);
            });

            return () => {
                editor.destroy();
            };
        }
    }, []);

    const imageUpload = (file) => {
        return new Promise((resolve, reject) => {
            const storageRef = ref(storage, `blogs/${file.name}`);
            const uploadTask = uploadBytesResumable(storageRef, file);

            uploadTask.on('state_changed',
                (snapshot) => {
                    const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                },
                (error) => {
                    console.error('Upload error:', error);
                    reject(error);
                },
                () => {
                    getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
                        resolve(downloadURL);
                    }).catch((error) => {
                        reject(error);
                    });
                }
            );
        });
    };

    const handlePublish = async () => {
        if (blogTitle.trim() === '') {
            toast.warning('Please add Title')
            return;
        }
        if (!selectedImage) {
            toast.warning('Please upload a cover image.');
            return;
        }
        if(!editorContent){
            toast.warning('Please add content to your blog');
            return;
        }

        try {
            // Simulate uploading image to Firebase
            const imageUrl = await imageUpload(uploadFile);

            // Construct JSON with blog data
            const data = {
                title: blogTitle,
                content: editorContent,
                coverImg: imageUrl
            };

            const response = await createBlog(data);
            if(response.status === 201){
                toast.success('Blog added Succussfully');
                
            }else{
                toast.error('Blog creation failed!! please try again')
            }

        } catch (error) {
            console.error('Error uploading image:', error);
            toast.error('Failed to upload image. Please try again.');
        }
    };

    const handleTitleChange = (e) => {
        setBlogTitle(e.target.value);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type (optional, you can add more checks)
            const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
            if (!allowedTypes.includes(file.type)) {
                alert('Only JPG, PNG, and GIF files are allowed.');
                return;
            }

            setSelectedImage(URL.createObjectURL(file));
            setUploadFile(file)
            setIsImageSelected(true);
            setIsValidImage(true);
        }
    };

    return (
        <StudentDashboardLayout>
            <div className="max-w-screen-xl mx-auto">
                <div className="mt-10 relative">
                    <button
                        onClick={handlePublish}
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded absolute top-0 left-0 mt-4 ml-4"
                    >
                        Publish
                    </button>
                    <textarea
                        value={blogTitle}
                        required
                        onChange={handleTitleChange}
                        placeholder="Enter Blog Title"
                        className="bg-white rounded-lg px-4 py-2 mb-4 block mx-auto w-full max-w-screen-md text-4xl font-bold text-center outline-none"
                        style={{ minHeight: '80px' }}
                    />
                    <div className="mb-4 text-center">
                        {isImageSelected ? (
                            <img src={selectedImage} alt="Cover" className="mx-auto max-w-full h-auto rounded-lg" />
                        ) : (
                            <div className={`bg-gray-300 mx-auto max-w-full h-64 rounded-lg ${isValidImage ? 'animate-pulse' : ''}`} />
                        )}
                    </div>
                    <div className="flex justify-center">
                        <label htmlFor="imageUpload" className="bg-white text-green-600 font-bold py-2 px-4 rounded cursor-pointer">
                            Click here to Upload Cover Image
                        </label>
                        <input
                            required
                            type="file"
                            id="imageUpload"
                            accept=".jpg, .jpeg, .png, .gif"
                            onChange={handleImageUpload}
                            className="hidden"
                        />
                        {!isValidImage && (
                            <p className="text-red-500 text-sm ml-2 mt-2">Please upload a valid image (JPG, PNG, GIF).</p>
                        )}
                    </div>
                    <div ref={contentRef} className="editable px-4 lg:px-0 mt-12 text-gray-700 max-w-screen-md mx-auto text-lg leading-relaxed outline-none">
                        {/* Content goes here */}
                    </div>
                </div>
            </div>
            <ToastContainer/>
        </StudentDashboardLayout>
    );
}
