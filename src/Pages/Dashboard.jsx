import SummaryBox from "../Component/SummaryBox";
import { MdArrowCircleUp } from "react-icons/md";
import { CiCirclePlus } from "react-icons/ci";
import { CiWallet } from "react-icons/ci";
import { Link } from "react-router";

const Dashboard = () => {
  return (
    <>
      <div className="px-6 grid grid-cols-3 gap-4">
        <SummaryBox
          icon={<MdArrowCircleUp />}
          title="Total In"
          amount="TK 0.00"
          type="in"
        />

        <SummaryBox
          icon={<MdArrowCircleUp />}
          title="Total Out"
          amount="TK 0.00"
          type="out"
        />
        <SummaryBox
          icon={<CiWallet />}
          title="Net Balance"
          amount="TK 0.00"
          type="balance"
        />

        {/* ========================================================= */}

        <div className="pt-23   flex justify-between col-span-3 w-full">
          <div className="flex gap-2 justify-center items-center">
            <p className="text-lg md:text-xl font-bold text-gray-800">
              savings
            </p>
            <span className="text-[9px] md:text-[12px] text-gray-400 px-1 rounded-md bg-gray-200">
              SAVINGS
            </span>
          </div>
          <div>
            <Link
              to="/"
              className="flex gap-1 items-center px-3 py-2 md:px-4 md:py-2.5  bg-black text-white text-[10px] md:text-sm  rounded cursor-pointer"
            >
              <CiCirclePlus className="text-sm md:text-lg " />
              NEW ENTTRY
            </Link>
          </div>
        </div>

        {/* =============================================================== */}
        <div className="col-span-3">
          <div className="col-span-2 bg-white rounded-xl shadow-sm  overflow-hidden">
            <div className=" bg-gray-100 text-gray-500 text-xs md:text-sm font-medium px-4 py-3 border border-gray-200 ">
              <ul>
                <li className="grid grid-cols-4">
                  <Link to="/">DATE</Link>
                  <Link to="/">RECEIVED</Link>
                  <Link t0="/">SPENT</Link>
                  <Link to="/">REMARK</Link>
                </li>
              </ul>
            </div>

            <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
              No transactions recorded.
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
