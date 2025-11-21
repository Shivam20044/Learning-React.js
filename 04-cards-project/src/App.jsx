import React from 'react'
import Card from './components/Card'

const App = () => {
    const jobOpenings = [
  {
    brandlogo: "https://placehold.co/100x100/4285F4/FFFFFF?text=G",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Senior Software Engineer (AI)",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Mountain View, USA",
  },
  {
    brandlogo: "https://placehold.co/100x100/0062E0/FFFFFF?text=M",
    companyName: "Meta",
    datePosted: "5 days ago",
    post: "Data Scientist (VR/AR)",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "London, UK",
  },
  {
    brandlogo: "https://placehold.co/100x100/FF9900/000000?text=A",
    companyName: "Amazon",
    datePosted: "1 week ago",
    post: "Product Manager (AWS)",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$105/hr",
    location: "Seattle, USA",
  },
  {
    brandlogo: "https://placehold.co/100x100/999999/FFFFFF?text=A",
    companyName: "Apple",
    datePosted: "3 days ago",
    post: "Hardware Engineer Intern",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Cupertino, USA",
  },
  {
    brandlogo: "https://placehold.co/100x100/E50914/FFFFFF?text=N",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "UX/UI Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$80/hr",
    location: "Los Gatos, USA",
  },
  {
    brandlogo: "https://placehold.co/100x100/0078D4/FFFFFF?text=M",
    companyName: "Microsoft",
    datePosted: "10 days ago",
    post: "Cloud Solutions Architect",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$115/hr",
    location: "Mumbai, India",
  },
  {
    brandlogo: "https://placehold.co/100x100/CC0000/FFFFFF?text=T",
    companyName: "Tesla",
    datePosted: "4 days ago",
    post: "Robotics Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$90/hr",
    location: "Austin, USA",
  },
  {
    brandlogo: "https://placehold.co/100x100/76B900/FFFFFF?text=N",
    companyName: "NVIDIA",
    datePosted: "1 month ago",
    post: "Deep Learning Researcher",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Santa Clara, USA",
  },
  {
    brandlogo: "https://placehold.co/100x100/00A1E0/FFFFFF?text=S",
    companyName: "Salesforce",
    datePosted: "6 days ago",
    post: "Junior Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$65/hr",
    location: "Bangalore, India",
  },
  {
    brandlogo: "https://placehold.co/100x100/FF0000/FFFFFF?text=A",
    companyName: "Adobe",
    datePosted: "3 weeks ago",
    post: "Digital Marketing Specialist",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Remote",
  },
  {
    brandlogo: "https://placehold.co/100x100/4285F4/FFFFFF?text=G",
    companyName: "Google",
    datePosted: "1 day ago",
    post: "Technical Program Manager",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$100/hr",
    location: "Hyderabad, India",
  },
  {
    brandlogo: "https://placehold.co/100x100/FF9900/000000?text=A",
    companyName: "Amazon",
    datePosted: "8 days ago",
    post: "Supply Chain Analyst",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$70/hr",
    location: "Toronto, Canada",
  },
];
  return (
    <div className='parent'>
      {jobOpenings.map(function(elem,idx){ //use idx to give each component a unique id so that will be differnciate

        return <div key={idx}>
          <Card  company={elem.companyName} logo={elem.brandlogo} date={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} location={elem.location} pay={elem.pay} />
        </div>
        
      })}
    </div>
  )
}

export default App