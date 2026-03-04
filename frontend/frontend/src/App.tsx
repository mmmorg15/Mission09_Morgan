
import './App.css'
import teamsdata from "./CollegeBasketballTeams.json"
import Heading from './Header'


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

function TeamList() {

  return (
    <>
    {teams.map((team) => {
      return <Team {...team} />
    })}
    </>
    
  )
}

function App() {
  

  return (
    <>
      <Heading />
      <TeamList />
    </>
  )
}

export default App
