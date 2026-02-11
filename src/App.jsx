import Card from './components/Card'

const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://th.bing.com/th?q=Google+Logo+White+Background&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.3&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 45,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.VUiOz5NClHWuZZ4442DrDQHaHa?w=160&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    companyName: "Meta",
    datePosted: "7 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 55,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.D2RNn1GFKt44SfQaLqFlaQHaHa?w=168&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    companyName: "Apple",
    datePosted: "10 days ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 65,
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.H_wQivMzvf50rbbeK2QmLgHaFU?w=217&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 40 ,
    location: "Chennai, India"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.Of2MrfKXGN1chuR1adiytQHaHa?w=176&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    companyName: "Netflix",
    datePosted: "8 days ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 70,
    location: "Remote, India"
  },
  {
    brandLogo: "https://th.bing.com/th?q=Microsoft+Logo+Clear+Background&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&dpr=1.3&pid=InlineBlock&rm=3&mkt=en-IN&cc=IN&setlang=en&adlt=moderate&t=1&mw=247",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Software Development Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 60,
    location: "Pune, India"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.QZRUtEA8SeOZrUtbE7XCegHaHa?w=149&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    companyName: "Tesla",
    datePosted: "12 days ago",
    post: "Automation Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 68,
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.C7zRa8l5iiuk_pOR-j01pQHaFA?w=254&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
    companyName: "IBM",
    datePosted: "9 days ago",
    post: "Cloud Application Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: 35,
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.1sca1jPkXDEhBq6V_oLMxAHaHk?w=175&h=150&c=6&o=7&dpr=1.3&pid=1.7&rm=3",
    companyName: "Oracle",
    datePosted: "4 days ago",
    post: "Java Backend Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 50,
    location: "Noida, India"
  },
  {
    brandLogo: "https://th.bing.com/th/id/OIP.Mpx8LZ2KJA9BzKjowkTGYgHaFj?w=185&h=150&c=6&o=7&dpr=1.3&pid=1.7&rm=3",
    companyName: "Adobe",
    datePosted: "11 days ago",
    post: "UI Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 62,
    location: "Bangalore, India"
  }
];

console.log(jobOpenings);

  return (
    <div className='parent'>
       {jobOpenings.map(function(elem, index){
          return  <div key={index}>
             <Card companyName={elem.companyName} date={elem.datePosted} brandLogo={elem.brandLogo} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}/>
          </div>
        })}

    </div>
  )
}

export default App
