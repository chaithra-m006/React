import React from 'react'
import Card from './components/Card'
const App = (props) => {
  const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    
    name: "Meta",
    datePosted: "2 weeks ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    salary: "$55/hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    name: "Amazon",
    datePosted: "1 month ago",
    post: "Backend Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    salary: "$65/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    name: "Apple",
    datePosted: "3 weeks ago",
    post: "iOS Developer",
    tag1: "Full-time",
    tag2: "Senior Level",
    salary: "$80/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    name: "Netflix",
    datePosted: "4 weeks ago",
    post: "Data Engineer",
    tag1: "Part-time",
    tag2: "Senior Level",
    salary: "$70/hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    name: "Google",
    datePosted: "2 months ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    salary: "$75/hour",
    location: "Delhi, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    name: "Microsoft",
    datePosted: "5 weeks ago",
    post: "Cloud Solutions Architect",
    tag1: "Full-time",
    tag2: "Senior Level",
    salary: "$85/hour",
    location: "Pune, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    name: "Tesla",
    datePosted: "6 weeks ago",
    post: "AI Engineer",
    tag1: "Full-time",
    tag2: "Junior Level",
    salary: "$60/hour",
    location: "Trivandrum, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/adobe.com",
    name: "Adobe",
    datePosted: "3 weeks ago",
    post: "UX Designer",
    tag1: "Part-time",
    tag2: "Mid Level",
    salary: "$58/hour",
    location: "Telangana, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    name: "NVIDIA",
    datePosted: "1 month ago",
    post: "Machine Learning Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    salary: "$90/hour",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/ibm.com",
    name: "IBM",
    datePosted: "10 weeks ago",
    post: "DevOps Engineer",
    tag1: "Full-time",
    tag2: "Mid Level",
    salary: "$65/hour",
    location: "Hyderabad, India"
  }
];

  return (
    <div>

{jobOpenings.map(function(elem){
  return <Card logo={elem.brandLogo}
  company={elem.name} date ={elem.datePosted} post ={elem.post} tag1 ={elem.tag1} tag2 ={elem.tag2} sal = {elem.salary} location ={elem.location}
  
  
  />
})}

  </div>
    
    
  )
}

export default App
