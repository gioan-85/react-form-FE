import './stylesheet/App.css';
import TopNav from './components/TopNav'
import HomeKV from './components/HomeKV';
import MainContent from './components/MainContent';


function App() {
  return (
    <section className="section-cover">
      <TopNav/>
      <HomeKV />
      <MainContent />
    </section>
  );
}

export default App;
