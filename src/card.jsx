import React, {useState} from 'react'
import { Bookmark } from 'lucide-react'
const Card = (props) => {
    const [saved, setSaved] = useState(false)
    return (
        <div className='parent'>
            <div className="card">
                <div className="top">
                    <img src={props.logo} alt="" className="src" />
                    <div className="save">
                        <button>Save <Bookmark size={14}/></button> 
                    </div>
                    
                </div>
                <div className="center">
                    <h5>{props.name} <small>{props.time}</small></h5>
                    <h3>{props.post}</h3> 
                    <div>
                        <h3>{props.tag1}</h3>   
                        <h3>{props.tag2}</h3> 
                    </div>
                </div>
                <div className="bottom">
                    <p>{props.stipend}</p>
                    <small>{props.place}</small>
                    <button className="apply">Apply Now</button>
                </div>
            </div>
        </div>
    )
}

export default Card
