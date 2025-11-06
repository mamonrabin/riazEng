import React from 'react';
import { CgMenuRight } from 'react-icons/cg';

const ExperienceCard = ({experience}) => {
    const {title,icon,description} = experience
    return (
        <div>
            <div className='flex items-center justify-between border-b border-gray-300 pb-6'>
                <h2 className='text-2xl font-bold line-clamp-1 '>{title}</h2>
                {/* <p>{icon}</p> */}
                <CgMenuRight size={25} className='text-secondary'/>
            </div>
            <p className='py-4 text-gray-500 line-clamp-4 w-80 '>{description}</p>
        </div>
    );
};

export default ExperienceCard;