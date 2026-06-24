import React, {useState} from 'react'
export default function TextForm(props){
  const [text, setText] = useState("Enter the text");
  const HandlerBtn=()=>{
    //console.log("Hi im a std"+text);
       const newText=text.toUpperCase();
       setText(newText);
  }
  const HandlerBtn1=()=>{
    //console.log("Hi im a std"+text);
       const newText=text.toLowerCase();
       setText(newText);
  }
  const HandlerBtn2=()=>{
    //console.log("Hi im a std"+text);
       const newText="";
       setText(newText);
  }
  const HandlerBtn3=()=>{
    //console.log("Hi im a std"+text);
       const newText=text.trim();
       const result=newText.replace(/\s+/g, ' ');
       setText(result);
  }
  const ChangeHandler=(event)=>{
    //console.log("onchange");
    setText(event.target.value);
  }
  return (
    <div style={{color:props.mode==='dark'?'white':'black'}}>
    <h1>{props.heading}</h1>
    <div className='mx-3'>
    <textarea rows="8"  onChange={ChangeHandler} value={text} style={{backgroundColor:props.mode==='dark'?'gray':'white'}}
     className="form-control" 
   >{text}</textarea>
   <button onClick={HandlerBtn}   className="mx-1 my-1 btn btn-primary">UpperCase</button>
   <button  onClick={HandlerBtn1}   className=" mx-1 my-1 btn btn-primary">LowerCase</button>
   <button  onClick={HandlerBtn2}   className=" mx-1 my-1 btn btn-primary">Clear Text</button>
   <button  onClick={HandlerBtn3}   className=" mx-1 my-1 btn btn-primary">Remove Space</button>
 </div>
 <div className='container'>
      <h1>Summary Details</h1>
      <p>{text.split(/\s+/).filter(element=>{return element.length!==0}).length} words and has {text.length} character</p>
      <p>{0.008*text.split(/\s+/).filter(element=>{return element.length!==0}).length} minutes read.</p>
      <h2>Preview</h2>
    {text}
 </div>
 </div>
  )
}
