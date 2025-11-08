import  { useState } from 'react'
import './App.css'

function App() {
const [title,setTitle] = useState("")
const [content,setContent] = useState("")
const [notes,setNotes] = useState([])
 

console.log(notes);

const handleAddNotes = ()=>{
  if(!title || !content){
  alert("Please fill the input field")
  }else{
    setNotes([...notes,{id:Date.now(),title,content}])
  }
  setTitle("")
  setContent("")
}

const handleDeleteNote = (id)=>{
  setNotes(notes?.filter(item=>item.id!==id))
}

  return (
    <div className='container-fluid bg-warning p-5' style={{minHeight:'100vh',width:'100%'}}> 
      <h1 className='fw-bolder fs-1 text-success-emphasis'>KEEP NOTES <i className="fa-solid fa-pen"></i></h1>
     <div className='d-flex flex-column justify-content-center align-items-center mt-5'>
      <input value={title} onChange={e=>setTitle(e.target.value)} type="text" className="form-control w-50" placeholder='Enter Title'/>
       <input value={content} onChange={e=>setContent(e.target.value)} type="text" className="form-control w-50 mt-2" placeholder='Take a note...'/>
       <button onClick={handleAddNotes} className='btn btn-secondary mt-3'>Add more...</button>
     </div>
         <div className='container d-flex justify-content-center mt-4 p-3' style={{ maxHeight: '100vh', overflowY: 'auto' }}>
           <ul className='list-group shadow w-50 border-0'>
              {
               notes?.map(item=>(
                <li key={item?.id} className='list-group-item bg-info-subtle mb-3'>
                 <div className='d-flex justify-content-between align-items-center'>
                   <div>
                     <h2>{item?.title}</h2>
                     <p>{item?.content}</p>
                   </div>
                   <div><button onClick={()=>handleDeleteNote(item?.id)} className='btn text-end text-danger'><i className="fa-solid fa-trash"></i></button></div>
                 </div>
               </li>
               ))
               }
           </ul>
         </div>
    </div>
  )
}

export default App
