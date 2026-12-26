import React from 'react'
import Card from './card'
const App = () => {
  const job = [
    {
      logo: "https://up.yimg.com/ib/th/id/OIP.3U8Vg47N2B98ulAT1-TqbQHaHa?pid=Api&rs=1&c=1&qlt=95&w=103&h=103",
      name: "Amazon",
      time : "5 days ago",
      post: "Senior UI/UX Designer",
      tag1: "Part-Time",
      tag2: "Senior Level",
      stipend: "$120/hr",
      place: "Mumbai, India",
    },
    {
      logo: "https://up.yimg.com/ib/th/id/OIP.VWR0Ei6K5EOuSfmvMtKarAHaHa?pid=Api&rs=1&c=1&qlt=95&w=124&h=124",
      name: "Google",
      time : "5 days ago",
      post: "Graphic Designer",
      tag1: "Part-Time",
      tag2: "Flexible Schedule",
      stipend: "$150-220k",
      place: "Kochi, India",
    },
    {
      logo: "https://up.yimg.com/ib/th/id/OIP.JhCLxLBkxh2FXvKlZtLIFQHaHa?pid=Api&rs=1&c=1&qlt=95&w=123&h=123",
      name: "Dribbble",
      time : "5 days ago",
      post: "Senior Motion Designer",
      tag1: "Contract",
      tag2: "Remote",
      stipend: "$85/hr",
      place: "Chennai, India",
    },
    {
      logo: "https://up.yimg.com/ib/th/id/OIP.V8xMrEt38gEnzoAEvA9cTgHaHY?pid=Api&rs=1&c=1&qlt=95&w=116&h=115",
      name: "Figma",
      time : "5 days ago",
      post: "UX Designer",
      tag1: "Full-Time",
      tag2: "In office",
      stipend: "$200-250k",
      place: "Bangalore, India",
    },
    {
      logo: "https://up.yimg.com/ib/th/id/OIP.EcfwQzFarAIWDaSibgyxzQHaHa?pid=Api&rs=1&c=1&qlt=95&w=90&h=90",
      name: "Airbnb",
      time : "5 days ago",
      post: "Junior UI/UX Designer",
      tag1: "Contract",
      tag2: "Remote",
      stipend: "$100/hr",
      place: "Delhi, India",
    },
    {
      logo: "https://tse1.mm.bing.net/th/id/OIP.H1rqC6-9r4YVeymE7e5guAHaHk?r=0&pid=Api&h=220&P=0",
      name: "Apple",
      time : "5 days ago",
      post: "Graphic Designer",
      tag1: "Full-Time",
      tag2: "Flexible Schedule",
      stipend: "$85-120k",
      place: "Kerala, India",
    },
  ];
  return (

    <div className="container">
      {job.map(function(val){
         return <Card 
              logo = {val.logo} 
              name = {val.name} 
              post = {val.post} 
              tag1 = {val.tag1} 
              tag2 = {val.tag2} 
              stipend = {val.stipend} 
              place = {val.place}
              />
      })}
    </div>
  )
}

export default App

