import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router';
import api from '../lib/axios';
import toast from 'react-hot-toast';
import {LoaderIcon , ArrowLeftIcon , Trash2Icon} from 'lucide-react'
import {Link , useNavigate} from 'react-router'

 const NoteDetailPage = () => {
  const [note , setNote] = useState('');
  const [loading , setLoading] = useState(true);
  const [saving , setSaving] = useState(false);

  const Navigate = useNavigate();

  const {id} = useParams(); 
  console.log({id});

  const handleDelete = async (e , id) => {
        e.preventDefault();
        if(!window.confirm('are you sure you want to delete this note?')) return ;

        try{
            await api.delete(`notes/${id}`);
            setNotes((prev) => prev.filter((note) => note._id !== id));
            toast.success('Note deleted successfully');
        }catch(err){
            console.log('err in handleDelete' , err);
            toast.error('Failed to delete note');
        }
    }
    const handleSave = async () =>{
      if(!note.title.trim() || !note.content.trim()){
        toast.error('please add a title or content')
        return
      }
      setSaving(true);

      try{
        await api.put(`/notes/${id}` , note)
        toast.success('note updated successfully');
        Navigate('/');
      }catch(err){
        console.log("error saving the note : " , err);
        toast.error('failed to update note');
      }finally{
        setSaving(false);
      }
    }
  useEffect(() => {
    const fetchNote = async () => {
      try{
        const res = await api.get(`/notes/${id}`);
        
        setNote(res.data);
      }catch(err){
        console.log('error in fetching note' , err);
        toast.error('failed to get the note');
      }finally{
        setLoading(false);
      }
    }
    
    fetchNote();
  } , [id]);

  if(loading){
    return(
      <div className="flex min-h-screen bg-base-200 items-center justify-center">
        <LoaderIcon className = 'animate-spin size-10' />
      </div>
    )
  }
  return (
  <div className='min-h-screen bg-base-200'>
     <div className="container mx-auto px-4 py-8">
      <div className="max-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <Link className='btn btn-ghost'>
          <ArrowLeftIcon className='h-5 w-5' />
          Back to Notes
          </Link>
          <button onClick={handleDelete} className='btn btn-error btn-outline'>
            <Trash2Icon className='h-5 w-5' />
            Delete Note
          </button>
        </div>

        <div className="card bg-base-100">
          <div className="card-body">
             <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Note title"
                  className="input input-bordered"
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })}
                />
              </div>

               <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea
                  placeholder="Write your note here..."
                  className="textarea textarea-bordered h-32"
                  value={note.content}
                  onChange={(e) => setNote({ ...note, content: e.target.value })}
                />
              </div>
              <div className="card-actions justify-end">
                <button className='btn btn-primary' disabled={saving} onClick={handleSave}>
                  {saving ? "Saving ..." : "Save Changes"}
                </button>
              </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  )
}

export default NoteDetailPage
