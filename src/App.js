import logo from './logo.svg';
import './App.css';
import Nav from './components/Nav';
import Section from './components/Section';
import Section1 from './components/Section1';
import Section2 from './components/Section2';
import Footer from './components/Footer';
import Header from './components/Header';


function App() {
  return (
    <div className="App">
      <Nav/>
      <Header/>
      <Section/>
      <Section1/>
      <Section2/>
      <Footer/>
    </div>
  );
}

export default App;
