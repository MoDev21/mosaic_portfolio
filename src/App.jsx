import { useState } from 'react'
import ReactDOM from 'react-dom/client'
import Home from './components/pages/Home'
import Portfolio from './components/pages/Portfolio'
import About from './components/pages/About'
import Navbar from './components/organisme/Navbar'
import { HashRouter, Routes, Route } from 'react-router-dom'









function App() {

  const [pages, setPages] = useState([
    {
      name: "Home",
      component: Home,
      active: false
    },
    {
      name: "About",
      component: About,
      active: false
    },
    {
      name: "Portfolio",
      component: Portfolio,
      active: true,
      categories: [
        'All',
        'Web Development',
        'Graphic Design',
        '3D',
        'UI/UX Design',
        'GameDev'
      ]
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState('All');

  function activate_page(chosen_name, categories) {
    console.log("chosen_name ", chosen_name);
    window.scrollTo(0, 0)
    setSelectedCategory(categories);    
    setPages(currentPages => 
      currentPages.map(page => ({
        ...page,
        active: page.name === chosen_name
      }))
    );
  };

  const [portfolio, setPortfolio] = useState([
    {
      "id": 1,
      "github": "",
      "tags": [],
      "diaporama_array": []
    }
  ]);

  return (
    <>
      <HashRouter>
        <Routes>
          {/* {pages.map((page, index) => {
            if (page.active) {
              return (
                  <Route path='/' element={<page.component
                    activate_page={activate_page}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                  />} />
              )
            }
            else if (page.name == null) {
              return(
                <Navbar />
              )
            }
          })}*/}
          <Route path='/' element={<Home
            activate_page={activate_page}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />} />
          <Route path='/portfolio' element={<Portfolio
            activate_page={activate_page}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />} />
          <Route path='/about' element={<About
            activate_page={activate_page}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />} />
        </Routes>
      </HashRouter>
      {/* {pages.map((page, index) => {
        if (page.active) {
          return (
            <div key={index}>
              <page.component
                activate_page={activate_page}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            </div>
          )
        }
        else if (page.name == null) {
          return(
            <Navbar />
          )
        }
      })}*/}
    </>
    
  )
}

export default App
