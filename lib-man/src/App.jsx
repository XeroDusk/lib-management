import { useEffect, useState } from "react"
import axios from 'axios'

function App() {
  
  const [search, setSearch] = useState("")
  const [books, error, loading ] = fetchQuery('https://www.googleapis.com/books/v1/volumes?q=harry+potter', search)
  

  return (
    <>
    <h1> Hello </h1>
    <input type="text" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)}/>
    {loading && <h2> Loading ... </h2> }
    {error && <h2>Something went wrong</h2>}
    {!error && <h2>Number of Books are: {books.length}</h2>}
    {books.map(book => <h3> {book.volumeInfo.title}</h3>)}
    </>
  )
}

const fetchQuery = (url, search) => {
  const [books, setBooks] = useState([])
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)


  useEffect(()=>{
    ;(async ()=>{
      try {
        setLoading(true)
        setError(false)
        const response = await axios.get(url)
        console.log(response.data.items)
        setBooks(response.data.items.filter((e) => e.volumeInfo.title.includes(search)))
        setLoading(false)
      } catch (error) {
        setError(true)
        setLoading(false)
      }
    })()
  }, [search])

  return [books, error, loading]

}

export default App
