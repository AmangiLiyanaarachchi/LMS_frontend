import React,{useEffect} from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Pagination } from 'swiper/modules';

export default function StudentAllCourses({allCourses}) {
  // alert(JSON.stringify(allcourses))
  useEffect(()=>{

  },[allCourses])
  return (
    <>
    <div>
      <h1 className='text-xl p-4 font-bold'>All Available Courses</h1>
    </div>
      <Swiper
        slidesPerView={3}
        spaceBetween={30}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >
        {/* {allCourses.length === 0 && (
        <p className='text-red-500'>No available courses</p>
      )} */}
        {allCourses.map((course, index) => (
            <SwiperSlide key={index}>
              <div
                className="bg-white p-6 mb-6 shadow transition duration-300 group transform hover:-translate-y-2 hover:shadow-2xl rounded-2xl cursor-pointer border"
              >
                <div className="relative mb-4 rounded-2xl">
                  <img src={course.imgURL} alt={course.title} className="w-full h-48 object-cover rounded-2xl" />
                  
                </div>
                <h3 className="font-medium text-xl leading-8">
                  <a
                    href=""
                    className="block relative group-hover:text-red-700 transition-colors duration-200"
                  >
                    {course.courseID} - {course.title}
                  </a>
                </h3>
                <div></div>
              </div>
            </SwiperSlide>
          ))}

      </Swiper>
    </>
  );
}
