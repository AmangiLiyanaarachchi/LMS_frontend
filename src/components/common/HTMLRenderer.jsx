import React from 'react';
import DOMPurify from 'dompurify';

function HTMLRenderer({ htmlContent }) {
    const sanitizedHTML = DOMPurify.sanitize(htmlContent);

    return (
        <div className='text-justify'
            dangerouslySetInnerHTML={{ __html: sanitizedHTML }}
        />
    );
}

export default HTMLRenderer;
