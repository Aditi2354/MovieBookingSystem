import { SelectValue } from "@radix-ui/react-select";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger } from "../ui/select";
export default function TheaterSelector({movie, theater, onTheaterChange}) {
 const handleChange = (value) => {
    onTheaterChange(value);
 };
    return (
        <Select onValueChange={handleChange} value={theater || ""} disabled={!movie}>
           <SelectTrigger className="w-full md:w-[320px] lg:w-[400px] h-12 text-base bg-gray-800 text-white">
                <SelectValue placeholder="Select a theater" />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 text-white text-base">
                <SelectGroup className="bg-gray-800 text-white ">
                    <SelectLabel>Theaters</SelectLabel>
                    {movie?.theatres.map((t,index) => (
                        <SelectItem key={index} value={t} className="py-2 text-base">
                            {t}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}