import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) => {
  
  return (
    //                     testing
    // <div className='card'>
    //     <div className="top">
    //         <img src="https://imgs.search.brave.com/bZ-lYSs5AZc6gHsaH6wLDsUjiWKN5s2auLRVQlw_6bM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAyLzk0LzUxLzg5/LzM2MF9GXzI5NDUx/ODk0MF9GQmZ3Wncz/MEhuV0JWOXB6RHA2/RUV2OXUxODVKTDZY/US5qcGc" alt="" />
    //             <button>Save <Bookmark size={12}/></button>
    //     </div>
    //     <div className="center">
    //         <h3>Amazon <span>5 days ago</span></h3>
    //         <h2>Senior UI/UX Designer</h2>
    //         <div className='tag'>
    //             <h4>Part time</h4>
    //             <h4>Senior Level</h4>
    //         </div>
    //     </div>
    //     <div className="bottom">
            
    //             <div>
    //                 <h3>$120/hr</h3>
    //                 <p>Mumbai, India</p>
    //             </div>
    //             <button>Apply Now</button>
            
    //     </div>
    // </div>
    <div className='card'>
        <div className="top">
            <img src={props.logo} alt="" />
                <button>Save <Bookmark size={12}/></button>
        </div>
        <div className="center">
            <h3>{props.company} <span>{props.date}</span></h3>
            <h2>{props.post}</h2>
            <div className='tag'>
                <h4>{props.tag1}</h4>
                <h4>{props.tag2}</h4>
            </div>
        </div>
        <div className="bottom">
            
                <div>
                    <h3>{props.pay}</h3>
                    <p>{props.location}</p>
                </div>
                <button>Apply Now</button>
            
        </div>
    </div>
  )
}

export default Card