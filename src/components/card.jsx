import React from 'react'
import {Bookmark} from "lucide-react"
const card = (props) => {
  console.log(props.company)
  return (


      <div className="card">

        <div className="top">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCw9ADW_e3phAevjk1wGYCyOujxGmT_3cTQQ&s" alt="" />
          <button>Save <Bookmark size={10} /></button>
        </div>

        <div className="center">
          <h3>{props.company}<span>5 Days Ago</span></h3>
          <h2>{props.post}</h2>
          <div className='tag'>
            <h4>Part Time</h4>
            <h4>Senior Level</h4>
          </div>

        </div>

        <div className="bottom">
          <div>
            <div>
              <h3>$120/hr</h3>
              <p>Mumbai , India </p>
            </div>
            
          </div>
          <button>Apply Now </button>

        </div>
      </div>
  
  )
}

export default card