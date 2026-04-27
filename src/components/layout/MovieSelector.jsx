import movies from "@/data/movies";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "../ui/select";
export default function MovieSelector({movieId, onMovieChange}) {
 const handleChange = (id) => {
    const selectedMovie = movies.find(movie => movie.id === id);
    onMovieChange(selectedMovie);
 };
    return (
        <Select onValueChange={handleChange} value={movieId || ""} >
            <SelectTrigger className="w-full md:w-[320px] lg:w-[400px] h-12 text-base bg-gray-800 text-white">
                <SelectValue placeholder="Select a movie" />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 text-white text-base">
                <SelectGroup className="bg-gray-800 text-white ">
                    <SelectLabel >Movies</SelectLabel>
                    {movies.map((movie) => (
                        <SelectItem key={movie.id} value={movie.id} className="py-2 text-base">
                            {movie.title}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}