import { Dialog,DialogHeader,DialogContent,DialogTitle} from '../ui/dialog'
import { useState } from 'react'
import seatData from '@/data/seats'
import getDates from '@/data/Dates'
import { toast } from "sonner";
export default function SeatLayout({open,onClose ,theater ,movie}){
const dates  =getDates()
const [selectedDate, setSelectedDate] = useState('today');
const [selectedSeats, setSelectedSeats] = useState([]);

const totalPrice = selectedSeats.length * (movie?.price || 0);
const handleSeatClick = (seat) => {
  if (seat.booked) return;

  if (selectedSeats.includes(seat.id)) {
    setSelectedSeats(selectedSeats.filter((s) => s !== seat.id));
  } else {
    setSelectedSeats([...selectedSeats, seat.id]);
  }
};
const getStoredSeats = () => {
  return JSON.parse(localStorage.getItem("bookedSeats")) || {};
};
const [bookedSeatsState, setBookedSeatsState] = useState(getStoredSeats());
const seats =
  (seatData[theater]?.[selectedDate] || []).map((seat) => ({
    ...seat,
    booked:
      seat.booked ||
      bookedSeatsState?.[theater]?.[selectedDate]?.includes(seat.id),
  }));
return(
    <Dialog open={open} onOpenChange={onClose}>
   <DialogContent className="bg-gray-900 text-white max-w-lg">
   <DialogHeader>
    <DialogTitle>Select Seats</DialogTitle>
   </DialogHeader>

   <div className='flex gap-2 mb-4'>
  {
    dates.map((d)=>(
        <button 
        key={d.key}
        onClick={()=> setSelectedDate(d.key)}
        className={`px-3 py-1 rounded ${selectedDate === d.key ? "bg-blue-500" : "bg-gray-700"}`}
        >{d.label}</button>
    ))
  }
   </div>

   <div className='grid grid-cols-4 gap-3'>
    {
        seats.map((seat)=>(
      <div
  key={seat.id}
  onClick={() => handleSeatClick(seat)}
  className={`p-2 text-center rounded cursor-pointer 
    ${seat.booked && "bg-gray-600 cursor-not-allowed"}
    ${!seat.booked && selectedSeats.includes(seat.id) && "bg-blue-500"}
    ${!seat.booked && !selectedSeats.includes(seat.id) && "bg-green-500"}
  `}
>
  {seat.id}
</div>
        ))
    }
   </div>
   <div className="mt-4 text-center">
  <p>Selected Seats: {selectedSeats.length}</p>
  <p>Total Price: ₹{totalPrice}</p>

  <button
  className="mt-2 bg-red-500 px-4 py-2 rounded"
  disabled={selectedSeats.length === 0}
 onClick={() => {
  const stored = JSON.parse(localStorage.getItem("bookedSeats")) || {};

  if (!stored[theater]) stored[theater] = {};
  if (!stored[theater][selectedDate]) stored[theater][selectedDate] = [];

  stored[theater][selectedDate] = [
    ...stored[theater][selectedDate],
    ...selectedSeats,
  ];

  localStorage.setItem("bookedSeats", JSON.stringify(stored));

  setBookedSeatsState(stored);

  toast.success("Booking Confirmed 🎉", {
    description: `${movie?.title} | Seats: ${selectedSeats.join(", ")} | ₹${totalPrice}`,
  });

  setSelectedSeats([]);
  onClose();
}}
>
  Book Now
</button>
</div>
   </DialogContent>
    </Dialog>
)
}