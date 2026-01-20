"use client"
import { FormEvent } from "react";

export default function Home() {
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
 
    const formData = new FormData(event.currentTarget)
    const response = await fetch('/api/book', {
      method: 'POST',
      body: formData,
    })
 
    const data = await response.json()
    console.log(data);
    if(data.success) {
      alert(data.message)
    }else {
      alert(data.message)
    }

  }


  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Assessment</h1>

    <form onSubmit={onSubmit}>
      <input type="datetime-local" name="startTime" />
      <input type="datetime-local" name="endTime" />
       <button type="submit">Submit</button>
    </form>

    </div>
  );
}
