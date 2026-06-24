import React, {useState} from 'react'

export default function About() {
      const [myStyle, setMyStyle]=useState({
        backgroundColor: 'black',
           color: 'white'
})
 const [textBtn,setTextBtn]=useState('Enable Dark Mode');
     const ToggleBtn=()=>{
        if(myStyle.color==='black'){
          setMyStyle({backgroundColor: 'black',
            color:'white'});
            setTextBtn('Enable Light Mode');
        }
        else{
            setMyStyle({backgroundColor: 'white',
            color:'black'});
            setTextBtn('Enable Dark Mode');
        }
     }
return (
    <div className='container' style={myStyle}><h1>About</h1>
    <div className="accordion" id="accordionExample">
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button
        className="accordion-button"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#collapseOne"
        aria-expanded="true"
        aria-controls="collapseOne"
      >
        Accordion Item #1
      </button>
    </h2>
    <div
      id="collapseOne"
      className="accordion-collapse collapse show"
      data-bs-parent="#accordionExample"
    >
      <div className="accordion-body"  style={myStyle}>
        <strong>This is the first item's accordion body.</strong> It is shown by
        default.
        <code>.accordion-body</code>, though the transition does limit overflow.
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button
        className="accordion-button collapsed"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#collapseTwo"
        aria-expanded="false"
        aria-controls="collapseTwo"
      >
        Accordion Item #2
      </button>
    </h2>
    <div
      id="collapseTwo"
      className="accordion-collapse collapse"
      data-bs-parent="#accordionExample"
    >
      <div className="accordion-body"  style={myStyle}>
        <strong>This is the second item's accordion body.</strong> It is hidden
        by default.
        the <code>.accordion-body</code>, though the transition does limit
        overflow.
      </div>
    </div>
  </div>
  <div className="accordion-item">
    <h2 className="accordion-header">
      <button
        className="accordion-button collapsed"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#collapseThree"
        aria-expanded="false"
        aria-controls="collapseThree"
      >
        Accordion Item #3
      </button>
    </h2>
    <div
      id="collapseThree"
      className="accordion-collapse collapse"
      data-bs-parent="#accordionExample"
    >
      <div className="accordion-body"   style={myStyle}>
        <strong>This is the third item's accordion body.</strong> It is hidden
        by default.
        the <code>.accordion-body</code>, though the transition does limit
        overflow.
      </div>
    </div>
  </div>
</div>
  <button onClick={ToggleBtn} className='btn btn-primary'>{textBtn}Click Me</button>
</div>
  )
}
