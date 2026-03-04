

// Merrick Morgan
// Section 1
// team 9 


import './App.css'
import teamsdata from "./CollegeBasketballTeams.json"
import Heading from './Header'

// I wanted to try importing and exporting. My header function is on the Header.txt file. 

const teams: TeamProps[] = teamsdata.teams;
type TeamProps = {
  tid: number;
  cid: number;
  did: number;
  school: string;
  name: string;
  abbrev: string;
  pop: number;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
}

// Team component that takes in the team information and displays it in a card format.
function Team(
  {school, name, city, state}:TeamProps) {
  return (
    
    <div className='card'>
      <h3>School Name: {school}</h3>
      <h3>Mascot Name: {name}</h3>
      <h3>Location (City,State): {city}, {state}</h3>
    </div>
    
  )
}

// TeamList component that maps through the teams and displays them using the Team component.
function TeamList() {

  return (
    <>
    {teams.map((team) => {
      return <Team {...team} />
    })}
    </>
    
  )
}


// App component that renders the Heading and TeamList components.
function App() {
  

  return (
    <>
      <Heading />
      <TeamList />
    </>
  )
}

export default App
