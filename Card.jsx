import React from 'react'

const Card = (props) => {
  return (
    
    <div className ="parent">
       <div className="card">
        <div className="top">
<img src ={props.logo}></img>
<button>Save</button>
</div>
          <div className="center">
<h3>{props.company} <span>{props.date}</span></h3>
<h2>{props.post}</h2>
          <div className="tag">
            <h4>{props.tag1}</h4>
            <h5>{props.tag2}</h5>
          </div>
        </div>
        <div className="bottom">
<div className="location">
  <h3>{props.sal}</h3>
  <p>{props.location}</p>
  </div>
  <div className="apply">
    <button>Apply Now</button>
  </div>

        </div>
      </div>
    </div>
  )
}

export default Card
