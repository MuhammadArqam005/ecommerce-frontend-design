import DE from "../images/assets/Layout1/Image/flags/DE@2x.png"
import AE from "../images/assets/Layout1/Image/flags/AE@2x.png"
import CN from "../images/assets/Layout1/Image/flags/CN@2x.png"
import DK from "../images/assets/Layout1/Image/flags/DK@2x.png"
import FR from "../images/assets/Layout1/Image/flags/FR@2x.png"
import GB from "../images/assets/Layout1/Image/flags/GB@2x.png"
import icon from "../images/assets/Layout1/Image/flags/icon.png"
import IT from "../images/assets/Layout1/Image/flags/IT@2x.png"
import RU from "../images/assets/Layout1/Image/flags/RU@2x.png"
import US from "../images/assets/Layout1/Image/flags/US@2x.png"
import { NavLink } from "react-router-dom"
import Header from './header.jsx'
import SubHeader from './subheader.jsx'
import Subscribe from "./subscribe.jsx"
function Home() {
    return (
        <>
            <Header />
            <SubHeader/>            
            <div className="xl:flex xl:w-295 mx-auto xl:my-5 xl:justify-between bg-white">
                <div className="px-2 w-full xl:w-60 inter-font font-normal">
                    <nav className="w-full overflow-x-scroll xl:overflow-x-auto xl:w-60">
                        <ul className="flex space-x-2 my-3 *:min-w-max *:p-2 max-xl:*:bg-[#EFF2F4] *:rounded-md *:text-[#0D6EFD] xl:flex-col xl:w-60 xl:space-x-0 xl:*:text-[#505050]">
                            <NavLink to="/automobiles" className={({ isActive }) => isActive ? 'bg-[#E5F1FF] inter-font font-medium dark rounded-md' : 'bg-white xl:rounded-none'}>Automobiles</NavLink>
                            <NavLink to="/gadgets" className={({ isActive }) => isActive ? 'bg-[#E5F1FF] inter-font font-medium dark rounded-md' : 'bg-white xl:rounded-none'}>Gadgets</NavLink>
                            <NavLink to="/clothes" className={({ isActive }) => isActive ? 'bg-[#E5F1FF] inter-font font-medium dark rounded-md' : 'bg-white xl:rounded-none'}>Clothes</NavLink>
                            <NavLink to="/accessories" className={({ isActive }) => isActive ? 'bg-[#E5F1FF] inter-font font-medium dark rounded-md' : 'bg-white xl:rounded-none'}>Accessories</NavLink>
                            <NavLink to="/interior" className={({ isActive }) => isActive ? 'bg-[#E5F1FF] inter-font font-medium dark rounded-md' : 'bg-white xl:rounded-none'}>Interior</NavLink>
                        </ul>
                    </nav>
                </div>
                <div className={`bg-[url(src/images/assets/Image/backgrounds/Banner-board-800x420%202.png)] bg-center w-screen aspect-1/0.5 bg-no-repeat bg-cover p-[6%] dark xl:w-166`}>
                    <p className="inter-font font-normal text-lg xl:text-[28px]">Latest trending</p>
                    <p className="inter-font font-semibold text-lg xl:text-[32px] xl:font-bold">Electronic items</p>
                    <button className="inter-font font-medium text-sm text-[#0D6EFD] bg-white py-1.5 px-2.5 rounded-md shadow-xs my-4.5 shadow-[#38383840] cursor-pointer xl:text-base xl:px-4 xl:py-2.5">Learn more</button>
                </div>
                <div className="hidden xl:block">
                    <div className="w-50 h-37.5 flex flex-col items-center justify-center space-y-2 rounded-md bg-[#E3F0FF] px-2.5">
                        <div className="flex justify-center space-x-2">
                            <div className="w-11 h-11 bg-[#91B1E7] rounded-full flex justify-center items-center mb-2.5"><svg xmlns="http://www.w3.org/2000/svg" height="28px" viewBox="0 -960 960 960" width="28px" fill="#DEE2E7"><path d="M367-527q-47-47-47-113t47-113q47-47 113-47t113 47q47 47 47 113t-47 113q-47 47-113 47t-113-47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Z" /></svg></div><p className="inter-font font-normal dark w-28">Hi, user lets get stated</p>
                        </div>
                        <button className="w-45 h-8 bg-linear-to-b from-[#127FFF] to-[#0067FF] inter-font font-medium text-white text-sm text-center rounded-md cursor-pointer">Join now</button>
                        <button className="w-45 h-8 bg-[#DEE2E7] inter-font font-medium text-[#0D6EFD] text-sm text-center rounded-md cursor-pointer">Log in</button>
                    </div>
                    <div className="w-50 h-24 bg-[#F38332] p-4 rounded-md my-2.5">
                        <p className="w-36 inter-font font-normal text-white">Get US $10 off with a new supplier</p>
                    </div>
                    <div className="w-50 h-24 bg-[#55BDC3] p-4 rounded-md">
                        <p className="w-36 inter-font font-normal text-white">Send quotes with supplier preferences</p>
                    </div>
                </div>
            </div>
            <div className="my-2.5 bg-white xl:flex xl:w-295 mx-auto">
                <div className="flex justify-between p-2 xl:flex-col xl:w-72 xl:border-y-1 xl:border-r-1 xl:border-[#DEE2E7] xl:justify-start xl:space-y-4">
                    <div><p className="inter-font font-semibold text-lg dark xl:text-xl">Deals and offers</p><p className="inter-font font-normal text-sm text-[#505050] xl:text-base">Electronic equipments</p></div>
                    <div className="flex space-x-1 justify-center items-center text-center gray-500 *:w-11 *:h-11 *:bg-[#EFF2F4] "><span className=""><p className="inter-font font-semibold">13</p><p className="inter-font font-normal text-sm">Hour</p></span><span className=""><p className="inter-font font-semibold">34</p><p className="inter-font font-normal text-sm">Min</p></span><span className=""><p className="inter-font font-semibold">56</p><p className="inter-font font-normal text-sm">Sec</p></span></div>
                </div>
                <div className="flex items-center w-screen overflow-x-scroll *:min-w-35 *:min-h-45 *:py-2 *:flex *:flex-col *:items-center *:justify-center *:space-y-1 *:border-y-1 *:border-r-1 *:border-[#DEE2E7] xl:overflow-x-auto xl:*:min-w-45">
                    <div className="">
                        <img className="w-24.5 h-24.5 xl:w-35 xl:h-35" src="src/images/assets/Layout/alibaba/Image/cloth/image%2030.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:text-base">Cloths</p>
                        <span className="bg-[#FFE3E3] px-3 py-2.5 inter-font font-medium text-sm text-[#EB001B] text-center rounded-3xl">-25%</span>
                    </div>
                    <div className="">
                        <img className="w-24.5 h-24.5 xl:w-35 xl:h-35" src="src/images/assets/Image/tech/image%2086.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:text-base">Tech</p>
                        <span className="bg-[#FFE3E3] px-3 py-2.5 inter-font font-medium text-sm text-[#EB001B] text-center rounded-3xl">-25%</span>
                    </div>
                    <div className="">
                        <img className="w-24.5 h-24.5 xl:w-35 xl:h-35" src="src/images/assets/Image/interior/1.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:text-base">Interior</p>
                        <span className="bg-[#FFE3E3] px-3 py-2.5 inter-font font-medium text-sm text-[#EB001B] text-center rounded-3xl">-25%</span>
                    </div>
                    <div className="">
                        <img className="w-24.5 h-24.5 xl:w-35 xl:h-35" src="src/images/assets/Layout/alibaba/Image/cloth/2%201.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:text-base">Cloths</p>
                        <span className="bg-[#FFE3E3] px-3 py-2.5 inter-font font-medium text-sm text-[#EB001B] text-center rounded-3xl">-25%</span>
                    </div>
                    <div className="">
                        <img className="w-24.5 h-24.5 xl:w-35 xl:h-35" src="src/images/assets/Image/tech/8.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:text-base">Tech</p>
                        <span className="bg-[#FFE3E3] px-3 py-2.5 inter-font font-medium text-sm text-[#EB001B] text-center rounded-3xl">-25%</span>
                    </div>
                    <div className="">
                        <img className="w-24.5 h-24.5 xl:w-35 xl:h-35" src="src/images/assets/Image/interior/6.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:text-base">Interior</p>
                        <span className="bg-[#FFE3E3] px-3 py-2.5 inter-font font-medium text-sm text-[#EB001B] text-center rounded-3xl">-25%</span>
                    </div>
                </div>
            </div>
            <div className="my-2.5 bg-white xl:flex xl:w-295 mx-auto xl:my-5">
                <div className="xl:w-70 xl:bg-[url(src/images/assets/image/backgrounds/Group%20969.png)] xl:bg-no-repeat xl:bg-center xl:bg-cover xl:h-64 p-4 xl:p-5"><p className="inter-font font-semibold text-lg xl:text-xl dark xl:w-31">Home and outdoor</p><button className="hidden w-31 h-10 px-4 bg-white inter-font font-medium dark rounded-md my-5 xl:block cursor-pointer">Source now</button></div>
                <div className="flex items-center w-screen overflow-x-scroll *:min-w-35 *:h-45 *:py-2 *:grid *:grid-cols-[auto] *:items-center *:justify-center *:space-y-1 *:border-y-1 *:border-r-1 *:border-[#DEE2E7] xl:w-225 xl:*:w-56 xl:*:h-32 xl:flex-wrap xl:*:space-y-0 xl:*:grid-cols-[1fr_auto] xl:*:grid-rows-[1fr_1fr_1fr] xl:*:px-4 xl:overflow-x-auto">
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/interior/7.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Home appliance</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/interior/6.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Soft chairs</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/interior/1.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Soft chairs</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/interior/7.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Home appliance</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/interior/6.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Soft chairs</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/interior/1.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Soft chairs</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/interior/7.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Home appliance</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/interior/6.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Soft chairs</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start">From USD 19</p>
                    </div>
                </div>
                <div className="inter-font font-medium text-[#0D6EFD] flex  space-x-1.5 items-center p-4 xl:hidden"><p>Source now</p><svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="#0D6EFD"><path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" /></svg></div>
            </div>
            <div className="my-2.5 bg-white xl:flex xl:w-295 mx-auto xl:my-5">
                <div className="xl:w-70 xl:bg-[url(src/images/assets/image/backgrounds/Image%2098.png)] xl:bg-no-repeat xl:bg-center xl:bg-cover xl:h-64 p-4 xl:p-5"><p className="inter-font font-semibold text-lg xl:text-xl dark xl:w-31">Consumer electronics</p><button className="hidden w-31 h-10 px-4 bg-white inter-font font-medium dark rounded-md my-5 xl:block cursor-pointer">Source now</button></div>
                <div className="flex items-center w-screen overflow-x-scroll *:min-w-35 *:h-45 *:py-2 *:grid *:grid-cols-[auto] *:items-center *:justify-center *:space-y-1 *:border-y-1 *:border-r-1 *:border-[#DEE2E7] xl:w-225 xl:*:w-56 xl:*:h-32 xl:flex-wrap xl:*:space-y-0 xl:*:grid-cols-[1fr_auto] xl:*:grid-rows-[1fr_1fr_1fr] xl:*:px-4 xl:overflow-x-auto">
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/tech/image%2033.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Electronic</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start ">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/tech/image%2032.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Electronic</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start ">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/tech/image%2034.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Electronic</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start ">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/tech/image%2033.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Electronic</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/tech/image%2032.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Electronic</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start ">From USD 19</p>
                    </div>
                    <div className="">
                        <img className="h-24.5 xl:h-21 xl:col-start-2 xl:col-end-3 xl:row-start-2 xl:row-end-4" src="src/images/assets/Image/tech/image%2034.png" alt="" />
                        <p className="text-sm inter-font font-normal dark xl:col-start-1 xl:col-end-3 xl:row-start-1 xl:row-end-2 text-center xl:text-base xl:text-start">Electronic</p>
                        <p className="inter-font font-normal gray-500 text-sm xl:col-start-1 xl:col-end-2 xl:row-start-2 xl:row-end-3 text-center xl:text-start ">From USD 19</p>
                    </div>
                </div>
                <div className="inter-font font-medium text-[#0D6EFD] flex  space-x-1.5 items-center p-4 xl:hidden"><p>Source now</p><svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="#0D6EFD"><path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" /></svg></div>
            </div>
            <div className="w-screen aspect-[1/0.4] bg-[url(src/images/assets/Image/backgrounds/Group%20982.png)] bg-no-repeat bg-center bg-cover px-5.5 py-6 xl:w-295 md:w-106 mx-auto xl:flex">
                <div><p className="inter-font font-semibold text-lg text-white w-8/10 xl:text-3xl">An easy way to send requests to all suppliers</p>
                    <p className="inter-font font-normal text-white py-4">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.</p>
                    <button className="inter-font font-medium text-white text-sm rounded-md bg-linear-to-b from-[#127FFF] to-[#0067FF] px-2.5 py-1.5 my-4 xl:hidden">Send inquiry</button></div>
                <div className="hidden w-123 h-86 bg-white shadow-xs shadow-[#38383840] rounded-md px-5 xl:flex flex-col justify-center space-y-5">
                    <p className="inter-font font-semibold text-xl dark">Send quote to suppliers</p>
                    <input type="text" className="w-110 h-10 border-1 border-[#DEE2E7] rounded-md inter-font font-normal placeholder:text-[#1C1C1C]" placeholder="What item you need?" />
                    <textarea className="w-110 h-18 border-1 border-[#DEE2E7] rounded-md inter-font font-normal dark p-2.5" placeholder="Type more details" name="" id=""></textarea>
                    <div>
                        <input className="w-51 h-10 border-1 border-[#DEE2E7] rounded-md placeholder:text-[#1C1C1C] px-2.5 inter-font font-normal" type="number" name="" id="" placeholder="Quantity" />
                        <select className="w-28 h-10 border-1 border-[#DEE2E7] rounded-md" name="" id="">
                            <option value="Pcs">Pcs</option>
                        </select>
                    </div>
                    <button className="inter-font font-medium text-white rounded-md bg-linear-to-b from-[#127FFF] to-[#0067FF] px-4 py-2.5 w-32">Send inquiry</button>
                </div>
            </div>
            <div className="xl:w-295 mx-auto p-4 xl:px-0">
                <p className="inter-font font-semibold text-lg dark xl:text-2xl">Recommended items</p>
                <div className="my-2.5 flex flex-wrap items-center space-x-2 space-y-2  *:bg-white *:w-41 xl:*:w-55  *:py-2 *:flex *:flex-col *:justify-center *:space-y-1 *:border-1 *:border-[#DEE2E7] mm:*:w-40 *:rounded-md xl:space-x-4 xl:space-y-4 ">
                    <div className="">
                        <img className="w-38 h-38 xl:w-50 xl:h-50 mx-auto" src="src/images/assets/Layout/alibaba/Image/cloth/Bitmap.png" alt="" />
                        <div className="px-2.5 xl:px-4"><p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font font-normal gray-500 text-sm w-32 ">T-shirts with multiple colors, for men</p></div>
                    </div>
                    <div className="">
                        <img className="w-38 h-38 xl:w-50 xl:h-50 mx-auto" src="src/images/assets/Layout/alibaba/Image/cloth/2%201.png" alt="" />
                        <div className="px-2.5 xl:px-4"><p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font font-normal gray-500 text-sm w-32 ">T-shirts with multiple colors, for men</p></div>
                    </div>
                    <div className="">
                        <img className="w-38 h-38 xl:w-50 xl:h-50 mx-auto" src="src/images/assets/Layout/alibaba/Image/cloth/image%2030.png" alt="" />
                        <div className="px-2.5 xl:px-4"><p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font font-normal gray-500 text-sm w-32 ">T-shirts with multiple colors, for men</p></div>
                    </div>
                    <div className="">
                        <img className="w-38 h-38 xl:w-50 xl:h-50 mx-auto" src="src/images/assets/Layout/alibaba/Image/cloth/image%2024.png" alt="" />
                        <div className="px-2.5 xl:px-4"><p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font font-normal gray-500 text-sm w-32 ">T-shirts with multiple colors, for men</p></div>
                    </div>
                    <div className="">
                        <img className="w-38 h-38 xl:w-50 xl:h-50 mx-auto" src="src/images/assets/Layout/alibaba/Image/cloth/image%2026.png" alt="" />
                        <div className="px-2.5 xl:px-4"><p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font font-normal gray-500 text-sm w-32 ">T-shirts with multiple colors, for men</p></div>
                    </div>
                    <div className="">
                        <img className="w-38 h-38 xl:w-50 xl:h-50 mx-auto" src="src/images/assets/Layout/alibaba/Image/cloth/Bitmap%20(2).png" alt="" />
                        <div className="px-2.5 xl:px-4"><p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font font-normal gray-500 text-sm w-32 ">T-shirts with multiple colors, for men</p></div>
                    </div>
                    <div className="">
                        <img className="w-38 h-38 xl:w-50 xl:h-50 mx-auto" src="src/images/assets/Image/tech/image%2086.png" alt="" />
                        <div className="px-2.5 xl:px-4"><p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font font-normal gray-500 text-sm w-32 ">T-shirts with multiple colors, for men</p></div>
                    </div>
                    <div className="">
                        <img className="w-38 h-38 xl:w-50 xl:h-50 mx-auto" src="src/images/assets/Layout/alibaba/Image/cloth/image%2026.png" alt="" />
                        <div className="px-2.5 xl:px-4"><p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font font-normal gray-500 text-sm w-32 ">T-shirts with multiple colors, for men</p></div>
                    </div>
                    <div className="">
                        <img className="w-38 h-38 xl:w-50 xl:h-50 mx-auto" src="src/images/assets/Layout/alibaba/Image/interior/image%2090.png" alt="" />
                        <div className="px-2.5 xl:px-4"><p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font font-normal gray-500 text-sm w-32 ">T-shirts with multiple colors, for men</p></div>
                    </div>
                    <div className="">
                        <img className="w-38 h-38 xl:w-50 xl:h-50 mx-auto" src="src/images/assets/Image/tech/image%2085.png" alt="" />
                        <div className="px-2.5 xl:px-4"><p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font font-normal gray-500 text-sm w-32 ">T-shirts with multiple colors, for men</p></div>
                    </div>
                </div>
            </div>
            <div className="hidden xl:block w-295 mx-auto">
                <p className="inter-font font-semibold text-2xl dark">Our extra services</p>
                <div className="flex items-center justify-center space-x-5 my-6 *:w-70 *:h-50 *:bg-white *:border-1 *:border-[#E0E0E0] *:rounded-md">
                    <div>
                        <div className="h-30 bg-[url(src/images/assets/Image/backgrounds/Mask%20group.png)]  bg-center bg-no-repeat bg-cover relative"><div className="absolute opacity-50 h-30 w-full  bg-[#1c1c1cc7]"></div><div className="absolute w-14 h-14 rounded-full bg-[#D1E7FF] border-2 border-white -bottom-7 right-5 flex justify-center items-center"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1c1c1c"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" /></svg></div></div>
                        <p className="inter-font font-medium py-4 px-5 w-51">Source from Industry Hubs</p>
                    </div>
                    <div>
                        <div className="h-30 bg-[url(src/images/assets/Image/backgrounds/Mask%20group%20(1).png)] relative"><div className="absolute opacity-50 h-30 w-full  bg-[#1c1c1cc7]"></div><div className="absolute w-14 h-14 rounded-full bg-[#D1E7FF] border-2 border-white -bottom-7 right-5 flex justify-center items-center"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1c1c1c"><path d="M200-80q-33 0-56.5-23.5T120-160v-451q-18-11-29-28.5T80-680v-120q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v120q0 23-11 40.5T840-611v451q0 33-23.5 56.5T760-80H200Zm0-520v440h560v-440H200Zm-40-80h640v-120H160v120Zm200 280h240v-80H360v80Zm120 20Z" /></svg></div></div>
                        <p className="inter-font font-medium py-4 px-5 w-51">Customize Your Products</p></div>
                    <div>
                        <div className="h-30 bg-[url(src/images/assets/Image/backgrounds/Image%20106.png)]  bg-center bg-no-repeat bg-cover relative"><div className="absolute opacity-50 h-30 w-full  bg-[#1c1c1cc7]"></div><div className="absolute w-14 h-14 rounded-full bg-[#D1E7FF] border-2 border-white -bottom-7 right-5 flex justify-center items-center"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1c1c1c"><path d="M120-160v-640l760 320-760 320Zm80-120 474-200-474-200v140l240 60-240 60v140Zm0 0v-400 400Z" /></svg></div></div>
                        <p className="inter-font font-medium py-4 px-5 w-51">Fast, reliable shipping by ocean or air</p>
                    </div>
                    <div>
                        <div className="h-30 bg-[url(src/images/assets/Image/backgrounds/image%20107.png)]  bg-center bg-no-repeat bg-cover relative"><div className="absolute opacity-50 h-30 w-full  bg-[#1c1c1cc7]"></div><div className="absolute w-14 h-14 rounded-full bg-[#D1E7FF] border-2 border-white -bottom-7 right-5 flex justify-center items-center"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1c1c1c"><path d="M480-80q-139-35-229.5-159.5T160-516v-244l320-120 320 120v244q0 152-90.5 276.5T480-80Zm0-84q97-30 162-118.5T718-480H480v-315l-240 90v207q0 7 2 18h238v316Z" /></svg></div></div>
                        <p className="inter-font font-medium py-4 px-5 w-51">Product monitoring and inspection</p>
                    </div>
                </div>
            </div>
            <div className="hidden xl:block w-295 mx-auto">
                <p className="inter-font font-semibold text-2xl dark">Suppliers by region</p>
                <div className="flex my-6 flex-wrap items-center justify-center space-y-2.5  *:w-55">
                    <div className="flex items-center space-x-2.5">
                        <img src={AE} alt="" className="h-5" />
                        <div>
                            <p className="inter-font font-normal dark">Arabic Emirates</p>
                            <p className="inter-font text-sm text-[#8B96A5]">shopname.ae</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                        <img src={icon} alt="" className="h-5" />
                        <div>
                            <p className="inter-font font-normal dark">Australia</p>
                            <p className="inter-font text-sm text-[#8B96A5]">shopname.aus</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                        <img src={US} alt="" className="h-5" />
                        <div>
                            <p className="inter-font font-normal dark">United States</p>
                            <p className="inter-font text-sm text-[#8B96A5]">shopname.us</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                        <img src={RU} alt="" className="h-5" />
                        <div>
                            <p className="inter-font font-normal dark">Russia</p>
                            <p className="inter-font text-sm text-[#8B96A5]">shopname.ru</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                        <img src={IT} alt="" className="h-5" />
                        <div>
                            <p className="inter-font font-normal dark">Italy</p>
                            <p className="inter-font text-sm text-[#8B96A5]">shopname.it</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                        <img src={DK} alt="" className="h-5" />
                        <div>
                            <p className="inter-font font-normal dark">Denmark</p>
                            <p className="inter-font text-sm text-[#8B96A5]">denmark.com.dk</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                        <img src={FR} alt="" className="h-5" />
                        <div>
                            <p className="inter-font font-normal dark">France</p>
                            <p className="inter-font text-sm text-[#8B96A5]">shopname.com.fr</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                        <img src={DE} alt="" className="h-5" />
                        <div>
                            <p className="inter-font font-normal dark">Germany</p>
                            <p className="inter-font text-sm text-[#8B96A5]">shopname.de</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                        <img src={CN} alt="" className="h-5" />
                        <div>
                            <p className="inter-font font-normal dark">China</p>
                            <p className="inter-font text-sm text-[#8B96A5]">shopname.ch</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2.5">
                        <img src={GB} alt="" className="h-5" />
                        <div>
                            <p className="inter-font font-normal dark">Great Britain</p>
                            <p className="inter-font text-sm text-[#8B96A5]">shopname.co.uk</p>
                        </div>
                    </div>
                </div>
            </div>
            <Subscribe/>
        </>
    )
}

export default Home