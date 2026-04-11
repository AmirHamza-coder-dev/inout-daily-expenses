import { LuBookLock } from "react-icons/lu";
import { PiSignInBold } from "react-icons/pi";
import { Link } from "react-router";


const Sidebar = () => {
  return (
    <div className="container">
      <div className=" bg-white shadow-sm   p-4 rounded-lg">
        <Link
          className=" shadow-sm flex items-center  rounded-lg justify-center"
          to="/"
        >
          <img src="/logo.png" alt="logo" className="h-15 md:h-25 w-60 object-cover" />
        </Link>

        <p className=" text-center mt-4 text-xs text-gray-400 font-bold mb-8">
          DAILY LEDGER
        </p>

        <div className="md:flex items-center justify-between   pt-4">
          <p className="text-[14px] text-gray-400 sm:hidden md:block">ACCOUNTS</p>
          <Link to='account'  className="text-[14px] text-center text-gray-400 tracking-wide border border-gray-100 rounded shadow-sm md:hidden sm:block">Add Accounts</Link>
          <Link to='account' className="sm:hidden md:block text-xl cursor-pointer">+</Link>
        </div>

        <div className="mt-9">
          <p className="md:text-lg text-gray-700">expence</p>
          <span className="text-[10px] md:text-xs text-gray-400 font-bold">DAILY EXPENSE</span>
        </div>

        <div className="mt-3.5 mb-17 p-1.5 shadow-sm rounded-md">
          <p className=" md:text-lg text-gray-700">savings</p>
          <span className="text-[10px] md:text-xs text-gray-400 font-bold">SAVINGS</span>
        </div>


      </div>



      <div className="bg-white flex mt-6 md:mt-8 items-center justify-center gap-3 shadow-sm  rounded py-2.5 px-7 ">
        <PiSignInBold className="hidden text-gray-800 md:block" />
        <Link className="text-xs font-medium text-gray-800 md:text-lg md:font-bold" >SIGN IN WITH GOOGLE</Link>
      </div>



      <div className="flex mt-8 items-center gap-3 text-gray-800">
        <LuBookLock className="text-xs md:text-lg"/>
        <p className="text-xs md:text-lg">Personal Ledger</p>
      </div>
    </div>
  );
};
export default Sidebar;
