import React from "react"
import HomePage from "./components/homepage"
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Signup from "./components/signup"
import SigninPage from "./components/signin"
import TodoPage from "./components/todo"
function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/signin" element={<SigninPage/>}/>
        <Route path="/todo" element={<TodoPage/>}/>
      </Routes>
    </Router>
    </>
  )
}

export default App
