import { useState } from 'react'
import './App.css'
import { useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from './firebase/firebase';

function App() {
  let navigate =useNavigate();
  let [form,setForm]=useState({
    name:"",
    email:"",
    password:""

    });

    let [error,setError]=useState("")

    let handleChange=(e)=>{
     setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    }

     const handleSubmit = async (e) => {
    e.preventDefault();

    
    if (!form.name) return setError("Name is required");
    if (!form.email) return setError("Email is required");
    if (!/\S+@\S+\.\S+/.test(form.email))
      return setError("Invalid email format");
    if (form.password.length < 6)
      return setError("Password must be at least 6 characters");

    try {
      
      const userData = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      
      await updateProfile(userData.user, {
        displayName: form.name
      });

      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  };

  return (

    

    <>
     <section>
      <div className="max-w-[1320px] m-auto">
        <div className="bg-slate-400 px-10 py-10 mt-20">
          <form action="" className='' onSubmit={handleSubmit}>
            <input type="text" placeholder='Your Name' className='block bg-amber-100 mb-2 outline-0 py-2 px-4 rounded-3xl' name='name' value={form.name}    onChange={handleChange}/>
            <input type="email" placeholder='Enter Your Email'  className='block  bg-amber-100 mb-2 outline-0 py-2 px-4 rounded-3xl' name='email'  value={form.email}  onChange={handleChange}/>
             <input type="password"  placeholder='password' className=' bg-amber-100 mb-2 outline-0 py-2 px-4 rounded-3xl' name='password' value={form.password}   onChange={handleChange} />
              {error && <p style={{ color: "red" }}>{error}</p>}
             <button type='submit' className='block bg-sky-300 px-6 py-2 text-white rounded-2xl '>Submit</button>
          </form>
        </div>
      </div>
     </section>
    </>
    
  )
}

export default App
