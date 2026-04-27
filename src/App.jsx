import movies from "./data/movies"
import { Card,CardContent } from "./components/ui/card"
import MovieSelector from "./components/layout/MovieSelector"
import TheaterSelector from "./components/layout/TheaterSelector"
import SeatLayout from "./components/layout/SeatLayout"
import { useState } from "react"
import { Toaster } from "sonner"
function App() {
 const [selectedMovie, setSelectedMovie] = useState(null);
 const [selectedTheater, setSelectedTheater] = useState(null);
 const [openSeatModal, setOpenSeatModal]= useState(false)
 const filteredMovies = selectedMovie ? [selectedMovie] : movies;
 const handleMovieChange = (movie) => {
  setSelectedMovie(movie);
  setSelectedTheater(null); 
  
 };
 const handleTheaterChange = (theater) => {
  setSelectedTheater(theater);
 };

  return (
    <>
    <div className="bg-black text-white min-h-screen md:p-8 lg:p-12 sm:p-4">
     <Toaster
  position="top-center"
  richColors
  toastOptions={{
    className: "text-lg px-6 py-4"
  }}
/>
      <div className="flex flex-col md:flex-row gap-6 p-4">
      <MovieSelector movieId={selectedMovie?.id} onMovieChange={handleMovieChange} />
      <TheaterSelector movie={selectedMovie} theater={selectedTheater} onTheaterChange={handleTheaterChange} />
    </div>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4
       bg-black text-white min-h-screen">
      { filteredMovies.map((movie)=>(
       <Card
            key={movie.id}
            className="bg-gray-800 cursor-pointer"
            onClick={() => {
              if (selectedTheater) {
                setOpenSeatModal(true)
              } else {
                alert("Please select theater first")
              }
            }}
          >
       <CardContent className="p-4">
       <img src={movie.poster} alt={movie.title} className=" mb-2 rounded"/>
        <h2 className="text-xl font-bold">{movie.title}</h2>
        <p className="text-yellow-400">{movie.rating}</p>
        <p className="text-lg font-bold">₹{movie.price}</p>
       </CardContent>
       </Card>
      ))}
       </div>
       <SeatLayout
        open={openSeatModal}
        onClose={()=> setOpenSeatModal(false)}
        theater={selectedTheater}
        movie={selectedMovie}
       />
    </div>

       
    </>
  )
}

export default App
