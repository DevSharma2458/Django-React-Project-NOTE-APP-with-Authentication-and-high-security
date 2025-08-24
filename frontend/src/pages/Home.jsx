import {useState, useEffect} from "react";
import api from "../api";
import Note from "../components/Note";
import "../styles/Home.css";
function Home ( ){
    const [notes, setNotes] = useState([]);
    const [content, setContent] = useState("");
    const [title, setTitle] = useState("");
    
    useEffect(() => {
        getNotes();
    }, [])



    const getNotes = () => {
        api
            .get("/api/notes/")
            .then((res => res.data))
            .then((data) => {setNotes(data)})
            .catch((err) => alert(err) );
        };
    const deleteNote = (id) => {
        api.delete(`/api/notes/delete/${id}/`).then(res => {
            if (res.status === 204) alert("Note Deleted!")
            else alert("Error Deleting Note")  
            getNotes();  
        }).catch(error => alert(error))
        
    }
    const createNote = (e) => {
        e.preventDefault();
        api.post("/api/notes/", { title, content })
            .then(res => {
                if (res.status === 201) alert("Note Created!");
                else alert("Error Creating Note")
                getNotes();
            }).catch(error => alert(error));
            
        }

    return (
        <div>
            <h1>Notes</h1>
            {notes.map((note) => (
                <Note key={note.id} note={note} onDelete={deleteNote} />
            ))}
            <form onSubmit={createNote}>
                <input 
                    type="text" 
                    placeholder="Title" 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} 
                />
                <br />
                <textarea 
                    placeholder="Content" 
                    value={content} 
                    onChange={(e) => setContent(e.target.value)} 
                />
                <br />
                <button type="submit">Create Note</button>
            </form>
        </div>
    );
}

export default Home;