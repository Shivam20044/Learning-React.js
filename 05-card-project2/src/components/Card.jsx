import React from 'react'
import { Building2 } from 'lucide-react'

const Card = () => {
  return (
    <div className="card">
        <div className="top">
            <h4 className='available'>available</h4>
            <h4>$55/hr</h4>
        </div>

        <div className="centre">
            <div className="profile">
                <img src="https://imgs.search.brave.com/LejgcvU0O7PMrAMg1IUXiQrc38gIgllE9HqNG1dgg5Q/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvZGVh/ZHBvb2wtbG9nby1p/bjN3OXRyZ2tjemVu/M2xmLmpwZw" alt="" />
                <h2 className="name">Wade Wilson</h2>
                <h3 className='over'>UI/UX DESIGNER</h3>
                <h3 className='ident'><Building2 size={14}  /> Epic Coders</h3>
            </div>

            <div className="skill">
                <h4>UI</h4>
                <h4>UX</h4>
                <h4>PHOTOSHOP</h4>
                <h4 className='heh'>+4</h4>

            </div>
            <div className="intro">
                <p>
                    Wade is a 32 year old UI/UX designer, with an impressive portfolio behind him.
                </p>
            </div>
        </div>

        <div className="bottom">
            <h3>VIEW PROFILE</h3>
        </div>

    </div>
  )
}

export default Card