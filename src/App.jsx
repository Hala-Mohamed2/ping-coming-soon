import Footer from "./components/Footer"
import Form from "./components/Form"
import Head from "./components/Head"


function App() {

  return (
    <div className="App flex items-center justify-center px-4 md:px-0 flex-col text-center mx-auto">
      <Head/>
      <Form/>
      <Footer/>
    </div>
  )
}

export default App
