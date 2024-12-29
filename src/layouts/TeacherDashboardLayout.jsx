import React from 'react';
import BreadCrumb from '../components/common/BreadCrumb';
import TeacherSideNavbar from '../components/layoutcomponents/TeacherSideNavbar';

function TeacherDashboardLayout({ children }) {
  return (
    <div >      
      <div className="w-full max-w-screen"> {/* Wrap main content and sidebar */}
        <nav className="z-50 flex flex-row fixed top-0 left-0 h-auto w-64 bg-gray-800 text-white overflow-none"> {/* Side navigation */}
          <TeacherSideNavbar />
        </nav>
       
        <main className='flex flex-col pl-72 pr-8 h-auto text-black mb-12'> {/* Main content area positioned to the right */}
            <div>
            <BreadCrumb/>
            </div>
            <div className='mt-4'>
                {children}
            </div> 
        </main>

        
      </div>
    </div>
  );
}

export default TeacherDashboardLayout;
