
import {Bookmark} from 'lucide-react'
import Card from './Card';

function App() {
  const jobOpaning = [
  {
    "brandLogo": "https://logo.clearbit.com/meta.com",
    "companyName": "Meta",
    "datePosted": "5 days ago",
    "post": "Frontend Engineer",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pricePerHourUSD": 95,
    "location": "Menlo Park, USA"
  },
  {
    "brandLogo": "https://logo.clearbit.com/amazon.com",
    "companyName": "Amazon",
    "datePosted": "10 weeks ago",
    "post": "Backend Developer",
    "tag1": "Full Time",
    "tag2": "Junior Level",
    "pricePerHourUSD": 55,
    "location": "Seattle, USA"
  },
  {
    "brandLogo": "https://logo.clearbit.com/apple.com",
    "companyName": "Apple",
    "datePosted": "2 weeks ago",
    "post": "iOS Engineer",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pricePerHourUSD": 105,
    "location": "Cupertino, USA"
  },
  {
    "brandLogo": "https://logo.clearbit.com/netflix.com",
    "companyName": "Netflix",
    "datePosted": "3 days ago",
    "post": "Data Scientist",
    "tag1": "Part Time",
    "tag2": "Senior Level",
    "pricePerHourUSD": 120,
    "location": "Los Gatos, USA"
  },
  {
    "brandLogo": "https://logo.clearbit.com/google.com",
    "companyName": "Google",
    "datePosted": "1 week ago",
    "post": "Machine Learning Engineer",
    "tag1": "Full Time",
    "tag2": "Junior Level",
    "pricePerHourUSD": 70,
    "location": "Mountain View, USA"
  },
  {
    "brandLogo": "https://logo.clearbit.com/microsoft.com",
    "companyName": "Microsoft",
    "datePosted": "4 weeks ago",
    "post": "Cloud Solutions Architect",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pricePerHourUSD": 110,
    "location": "Redmond, USA"
  },
  {
    "brandLogo": "https://logo.clearbit.com/openai.com",
    "companyName": "OpenAI",
    "datePosted": "9 days ago",
    "post": "AI Research Engineer",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pricePerHourUSD": 150,
    "location": "San Francisco, USA"
  },
  {
    "brandLogo": "https://logo.clearbit.com/tesla.com",
    "companyName": "Tesla",
    "datePosted": "6 weeks ago",
    "post": "Autopilot Software Engineer",
    "tag1": "Full Time",
    "tag2": "Junior Level",
    "pricePerHourUSD": 60,
    "location": "Austin, USA"
  },
  {
    "brandLogo": "https://logo.clearbit.com/nvidia.com",
    "companyName": "NVIDIA",
    "datePosted": "12 days ago",
    "post": "GPU Driver Engineer",
    "tag1": "Part Time",
    "tag2": "Senior Level",
    "pricePerHourUSD": 130,
    "location": "Santa Clara, USA"
  },
  {
    "brandLogo": "https://logo.clearbit.com/adobe.com",
    "companyName": "Adobe",
    "datePosted": "8 days ago",
    "post": "Full-Stack Developer",
    "tag1": "Full Time",
    "tag2": "Junior Level",
    "pricePerHourUSD": 65,
    "location": "San Jose, USA"
  }
]


  return (
<>
    <div className="parent">
    {jobOpaning.map(function (e,idx) {
      return <div key={idx}>
        <Card  company= {e.companyName} post  = {e.post} tag1 = {e.tag1} tag2 ={e.tag2} datePosted = {e.datePosted} pricePerHourUSD = {e.pricePerHourUSD} 
      location = {e.location}
      brandLogo = {e.brandLogo}
      
      />
      </div>
    })}
      
    </div>
</>
  )
}

export default App;
