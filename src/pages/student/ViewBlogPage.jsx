import StudentDashboardLayout from '../../layouts/StudentDashboardLayout'
import { useLocation } from 'react-router-dom'
import CommentsSection from '../../components/studentcomponents/CommentsSection';
import HTMLRenderer from '../../components/common/HTMLRenderer';
export default function StudentBlogPage() {
    const location = useLocation();
    const blog = location.state?.data;
    // alert(JSON.stringify(blog))
    const blogid = blog?.id;
    
    if (!blog) {
        return (
            <StudentDashboardLayout>
                <div className="max-w-screen-xl mx-auto">
                    <p className="mt-10 text-center">No blog data available.</p>
                </div>
            </StudentDashboardLayout>
        );
    }


    return (
        <StudentDashboardLayout>
            <div>
                {/* Blog Section */}
                <div className="max-w-screen-xl mx-auto">
                    <div className="mt-10">
                        <div className="mb-4 md:mb-0 w-full max-w-screen-md mx-auto relative" style={{ height: '24em' }}>
                            <div
                                className="absolute left-0 bottom-0 w-full h-full z-10"
                                style={{ backgroundImage: 'linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.7))' }}
                            ></div>
                            <img src={blog.coverImg} className="absolute left-0 top-0 w-full h-full z-0 object-cover" alt={blog.title} />
                            <div className="p-4 absolute bottom-0 left-0 z-20">
                                <h2 className="text-4xl font-semibold text-gray-100 leading-tight">
                                    {blog.title}
                                </h2>
                                <div className="flex mt-3">
                                    <div>
                                        <p className="font-semibold text-gray-200 text-sm">{blog.author.username || "Unknown Author"}</p>
                                        <p className="font-semibold text-gray-400 text-xs">{blog.publishAt}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="px-4 lg:px-0 mt-12 text-gray-700 max-w-screen-md mx-auto text-lg leading-relaxed">
                            <HTMLRenderer htmlContent={blog.content} />
                        </div>
                    </div>
                </div>

                {/* Comment Section */}
                <div class="mt-12 antialiased mx-auto max-w-screen-sm">
                    <div class="max-w-2xl mx-auto px-4">
                        
                        <CommentsSection blogId={blogid}/>

                    </div>
                </div>
            </div>
        </StudentDashboardLayout>
    );
}
