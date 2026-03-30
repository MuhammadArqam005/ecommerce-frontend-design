import { useEffect, useState } from "react";
import logo from "../images/assets/Layout/Brand/logo-colored.png"
import { NavLink, useNavigate, useLocation } from "react-router-dom"
import Rating from "./rating";
import SubHeader from "./subheader.jsx";
function Item() {
    const location = useLocation();
    const paths = location.pathname.split('/').filter(path => path);
    // for mobile devices active image index
    const [imageNumber, setImageNumber] = useState(0)
    // for laptop active image index
    const [largeDeviceImageNumber, setLargeDeviceImageNumber] = useState(0)
    const navigate = useNavigate()
    const [activeImg, setActiveImage] = useState('http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap.png')
    function forwardImage() {
        let imageSlider = document.getElementById('imageSlider');
        Array.from(imageSlider.childNodes).forEach((element, index) => {
            if (index == imageNumber + 1) { element.style.transform = `translateX(-${index * 304}px)`; }

        })
        setImageNumber(imageNumber => imageNumber + 1)
    }

    function backwardImage() {
        let imageSlider = document.getElementById('imageSlider');
        Array.from(imageSlider.childNodes).forEach((element, index) => {
            if (index == imageNumber) element.style.transform = `translateX(0px)`
        })
        setImageNumber(imageNumber => imageNumber - 1)
    }
    function changeActiveImage(e) {
        setActiveImage(e.target.src)
        setLargeDeviceImageNumber(e.target.dataset.index)
    }
    return (
        <>
                <div id="header" className="grid px-2 grid-cols-[65%_35%] grid-row-[1fr_1fr] lg:grid-cols-[16%_minmax(600px,665px)_24%] lg:grid-rows-1 py-2 justify-between m-0 bg-white w-full gap-y-4 items-center xl:px-32">
                    <div className="flex  items-center col-start-1 col-end-2 space-x-2 inter-font font-normal dark"><svg className="cursor-pointer lg:hidden" onClick={() => navigate(-1)} xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1C1C1C"><path d="M360-240 120-480l240-240 56 56-144 144h568v80H272l144 144-56 56Z" /></svg><img src={logo} alt="" className="hidden w-29 lg:block" /></div>
                    <div id="searchField" className="hidden lg:flex row-start-2 col-start-1 col-end-3 lg:col-start-2 lg:col-end-3 items-center border-1 border-[#0D6EFD] rounded-lg lg:row-start-1">
                        <input type="text" placeholder="Search" className="inter-font font-normal w-105 h-10 py-2.5 px-1.5 rounded-r-lg" />
                        <select name="category" id="category" className={`inter-font font-normal dark h-10 w-40 py-2 px-4 border-l-1 border-[#0D6EFD]  cursor-pointer hidden lg:block`}>
                            <option value="all">All Category</option>
                            <option value="cloths">Clothes</option>
                            <option value="tech">Tech</option>
                            <option value="interior">Interior</option>
                        </select>
                        <button className="inter-font font-medium white w-25 h-10 bg-linear-to-b from-[#127FFF] to-[#0067FF] border-0 rounded-r-lg cursor-pointer  hidden lg:block">Search</button>
                    </div>
                    <div id="account" className="flex flex-wrap  justify-end space-x-5 col-start-2 col-end-3 lg:col-start-3 lg:col-end-4">
                        <span className="flex flex-col items-center fill-[#1c1c1c] lg:fill-[#8B96A5]"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill=""><path d="M367-527q-47-47-47-113t47-113q47-47 113-47t113 47q47 47 47 113t-47 113q-47 47-113 47t-113-47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Z" /></svg><p className="inter-font font-normal text-xs lg:text-[#8B96A5]">Profile</p></span>
                        <span className=" lg:flex lg:flex-col lg:items-center hidden"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#8B96A5"><path d="M80-80v-720q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H240L80-80Zm160-320h320v-80H240v80Zm0-120h480v-80H240v80Zm0-120h480v-80H240v80Z" /></svg><p className="inter-font font-normal text-xs gray-500">Message</p></span>
                        <span className=" lg:flex lg:flex-col lg:items-center hidden"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#8B96A5"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Z" /></svg><p className="inter-font font-normal text-xs gray-500">Orders</p>
                        </span>
                        <span className="flex flex-col items-center fill-[#1c1c1c] lg:fill-[#8B96A5]"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill=""><path d="M223.5-103.5Q200-127 200-160t23.5-56.5Q247-240 280-240t56.5 23.5Q360-193 360-160t-23.5 56.5Q313-80 280-80t-56.5-23.5Zm400 0Q600-127 600-160t23.5-56.5Q647-240 680-240t56.5 23.5Q760-193 760-160t-23.5 56.5Q713-80 680-80t-56.5-23.5ZM208-800h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Z" /></svg><p className="inter-font font-normal text-xs lg:text-[#8B96A5]">My Cart</p></span>
                    </div>
                </div>
            <SubHeader />
            <div id="breadcrumb" className="hidden px-4 xl:px-32 inter-font text-[#8B96A5] space-x-2  lg:flex my-5"><NavLink to={"/"}>Home</NavLink>{paths.map((path, index) => {
                return (
                    <div key={index} className="flex items-center space-x-2">
                        <p>{`>`}</p>
                        <NavLink to={`/${path}`}>{(path[0].toUpperCase()).concat(path.slice(1))}</NavLink>
                    </div>
                )
            })}</div>
            <div className="flex flex-col xl:flex-row xl:w-295 items-center xl:h-145 xl:bg-white xl:border-1 xl:border-[#DEE2E7] xl:my-5 xl:rounded-md xl:mx-auto xl:space-x-6 xl:px-5 xl:items-start xl:py-5">
                <div className="relative w-80 xl:min-w-95 xl:min-h-95 xl:h-128 overflow-x-hidden h-76">
                    <div id="imageSlider" className="w-full h-76 xl:min-h-95 flex items-center space-x-0.5 *:min-w-76 *:h-76  xl:hidden">
                        <div className=" transition duration-300 ease-in-out bg-[#F0F0F0] flex justify-center items-center">
                            <img className="w-69 h-69 xl:w-87 xl:h-87" src={'http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap.png'} alt="" />
                        </div>
                        <div className="transition duration-300 ease-in-out bg-[#E7E7E7] flex justify-center items-center">
                            <img className="w-69 h-69 xl:w-87 xl:h-87" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap%20(2).png" alt="" />
                        </div>
                        <div className="transition duration-300 ease-in-out bg-[#E7E7E7] flex justify-center items-center">
                            <img className="w-69 h-69 xl:w-87 xl:h-87" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap.png" alt="" />
                        </div>
                        <div className="transition duration-300 ease-in-out bg-[#E7E7E7] flex justify-center items-center">
                            <img className="w-69 h-69 xl:w-87 xl:h-87" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap%20(2).png" alt="" />
                        </div>
                    </div>
                    <div className="hidden border-1 border-[#DEE2E7] rounded-md xl:flex xl:w-95 xl:h-95 items-center justify-center">
                        <img className="xl:w-87 xl:h-87" src={activeImg} alt="" />
                    </div>
                    <div className="w-15 xl:hidden h-7 rounded-4xl bg-[#00000040] absolute flex items-center px-2 justify-between bottom-2.5 right-2.5">
                        <svg onClick={backwardImage} className={`${imageNumber == 0 ? "fill-gray-500 pointer-events-none" : "fill-white"} `} xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="#FFFFFF"><path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z" /></svg>
                        <svg onClick={forwardImage} className={`${imageNumber >= 3 ? "fill-gray-500 pointer-events-none" : "fill-white"} `} xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill=""><path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z" /></svg>
                    </div>
                    <div id="testing" className={`hidden xl:flex my-5 xl:items-center *:bg-white  *:border-[#DEE2E7]  *:rounded-md *:border-1  *:w-14 *:h-14 space-x-2.5  *:flex *:items-center *:justify-center [&>*:nth-child(${largeDeviceImageNumber + 1})]:border-[#505050]`}>
                        <div className="" >
                            <img className="w-12 h-12 cursor-pointer" data-index={0} src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap.png" alt="" onClick={changeActiveImage} />
                        </div>
                        <div className="">
                            <img className="w-12 h-12 cursor-pointer" data-index={1} src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap%20(2).png" alt="" onClick={changeActiveImage} />
                        </div>
                        <div className="">
                            <img className="w-12 h-12 cursor-pointer" data-index={2} src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap.png" alt="" onClick={changeActiveImage} />
                        </div>
                        <div className="">
                            <img className="w-12 h-12 cursor-pointer" data-index={3} src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap%20(2).png" alt="" onClick={changeActiveImage} />
                        </div>
                    </div>
                </div>
                <div className="p-4 xl:p-0 flex flex-col bg-white space-y-2.5">
                    <div className="text-[#00B517]  xl:items-center space-x-0.5 hidden xl:flex"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z" /></svg>In stock</div>
                    <div className="flex items-center space-x-2.5 space-y-1.5 flex-wrap">
                        <div className="flex items-center">
                            <Rating stars="4" />
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" height="6px" viewBox="0 -960 960 960" width="6px" fill="#DBDBDB"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" /></svg>
                        <div className="flex items-center space-x-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="#BDC4CD"><path d="M240-400h320v-80H240v80Zm0-120h480v-80H240v80Zm0-120h480v-80H240v80ZM80-80v-720q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H240L80-80Zm126-240h594v-480H160v525l46-45Zm-46 0v-480 480Z" /></svg>
                            <p className="inter-font text-sm text-[#787A80]">32 reviews</p>
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" height="6px" viewBox="0 -960 960 960" width="6px" fill="#DBDBDB"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" /></svg>
                        <div className="flex items-center space-x-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="#BDC4CD"><path d="M221-120q-27 0-48-16.5T144-179L42-549q-5-19 6.5-35T80-600h190l176-262q5-8 14-13t19-5q10 0 19 5t14 13l176 262h192q20 0 31.5 16t6.5 35L816-179q-8 26-29 42.5T739-120H221Zm-1-80h520l88-320H132l88 320Zm316.5-103.5Q560-327 560-360t-23.5-56.5Q513-440 480-440t-56.5 23.5Q400-393 400-360t23.5 56.5Q447-280 480-280t56.5-23.5ZM367-600h225L479-768 367-600Zm113 240Z" /></svg>
                            <p className="inter-font text-sm text-[#787A80]">150 solds</p>
                        </div>
                    </div>
                    <p className="inter-font font-medium dark">Product name goes here</p>
                    <div className="xl:bg-[#FFF0DF] flex items-center justify-between xl:p-4"><div className="inter-font flex xl:flex-col xl:items-start items-center space-x-1.5"><p className="font-semibold text-[#FA3434] xl:text-lg">$129.95</p><p className="inter-font text-sm text-[#8B96A5]">(50-100 pcs)</p></div><div className="inter-font xl:flex xl:flex-col xl:items-start items-center space-x-1.5  border-l-1 border-[#BDC1C8] pl-2.5 hidden"><p className="font-semibold dark xl:text-lg">$129.95</p><p className="inter-font text-sm text-[#8B96A5]">(50-100 pcs)</p></div><div className="inter-font  border-l-1 border-[#BDC1C8] pl-2.5 xl:flex xl:flex-col xl:items-start items-center space-x-1.5 hidden"><p className="font-semibold dark xl:text-lg">$129.95</p><p className="inter-font text-sm text-[#8B96A5]">(50-100 pcs)</p></div></div>
                    <div className="flex flex-wrap items-center justify-center xl:hidden gap-2"><button className="inter-font font-medium text-white rounded-md bg-linear-to-b from-[#127FFF] to-[#0067FF] text-center w-70 h-10 cursor-pointer">Send inquiry</button><div className="w-10 h-10 bg-white flex justify-center items-center border-1 border-[#DEE2E7] rounded-md shadow-xs shadow-[#38383814]"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#0D6EFD"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z" /></svg></div></div>
                    <div className="inter-font xl:hidden">
                        <table className="table-auto w-full">
                            <tbody>
                                <tr>
                                    <td className="text-[#8B96A5]">Condition</td>
                                    <td className="text-[#505050]">Brand new</td>
                                </tr>
                                <tr>
                                    <td className="text-[#8B96A5]">Material</td>
                                    <td className="text-[#505050]">Plastic</td>
                                </tr>
                                <tr>
                                    <td className="text-[#8B96A5]">Category</td>
                                    <td className="text-[#505050]">Electronics, gadgets</td>
                                </tr>
                                <tr>
                                    <td className="text-[#8B96A5]">Item num</td>
                                    <td className="text-[#505050]">23421</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="inter-font hidden xl:block">
                        <table className="w-full border-b-1 border-[#E0E0E0] py-4 table-fixed border-separate border-spacing-x-2">
                            <tbody>
                                <tr className="">
                                    <td className="py-0.5 w-3/10 text-[#8B96A5]">Price:</td>
                                    <td className="text-[#505050]">Negotiable</td>
                                </tr>
                            </tbody>
                        </table>
                        <table className="w-full border-b-1 border-[#E0E0E0] py-4 table-fixed border-separate border-spacing-x-2">
                            <tbody>
                                <tr className="">
                                    <td className="py-0.5 w-3/10 text-[#8B96A5]">Type:</td>
                                    <td className="text-[#505050]">Classic shoes</td>
                                </tr>
                                <tr className="">
                                    <td className="py-0.5 w-3/10 text-[#8B96A5]">Material:</td>
                                    <td className="text-[#505050]">Plastic material</td>
                                </tr>
                                <tr className="">
                                    <td className="py-0.5 w-3/10 text-[#8B96A5]">Design:</td>
                                    <td className="text-[#505050]">Modern nice</td>
                                </tr>
                            </tbody>
                        </table>
                        <table className="w-full border-b-1 border-[#E0E0E0] py-4 table-fixed border-separate border-spacing-x-2">
                            <tbody>
                                <tr className="">
                                    <td className="py-0.5 w-3/10 text-[#8B96A5]">Customization:</td>
                                    <td className="text-[#505050]">Customized logo and design custom packages</td>
                                </tr>
                                <tr className="">
                                    <td className="py-0.5 w-3/10 text-[#8B96A5]">Protection:</td>
                                    <td className="text-[#505050]">Refund Policy</td>
                                </tr>
                                <tr className="">
                                    <td className="py-0.5 w-3/10 text-[#8B96A5]">Warranty:</td>
                                    <td className="text-[#505050]">2 years full warranty</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="xl:hidden">
                        <p className="inter-font text-[#505050] line-clamp-3">Info about edu item is an ideal companion for anyone engaged in learning. The drone provides precise and</p>
                        <div className="inter-font font-medium text-[#0D6EFD]">Read more</div>
                    </div>
                </div>
                <div>
                    <div className="p-2.5 xl:p-4 w-full xl:min-w-70 my-2.5 max-w-85 min-h-30 bg-white border-1 border-[#DEE2E7] rounded-md xl:shadow-xs shadow-[#38383814]">
                        <div className="flex justify-center space-x-2.5">
                            <div className="min-w-12 min-h-12 bg-[#C6F3F1] flex justify-center items-center inter-font font-semibold text-[#4CA7A799] text-[28px] rounded-sm">
                                <p>R</p>
                            </div>
                            <div className="inter-font w-full text-[#505050]">
                                <p>Supplier</p>
                                <p>Guanjoi Trading LLC</p>
                            </div>
                            <svg xmlns="http://www.w3.org/2000/svg" className="min-w-6 max-w-6 max-h-6 min-h-6 xl:hidden" viewBox="0 -960 960 960" fill="#8B96A5"><path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z" /></svg>
                        </div>
                        <hr className="border-1 border-[#DEE2E7] my-3 xl:my-5" />
                        <div className="inter-font flex *:flex text-[#505050] justify-between *:items-center *:space-x-1.5 xl:flex-col xl:*:space-x-4 xl:space-y-3 xl:my-3">
                            <div><img className="" src="http://localhost:5173/src/images/assets/Layout1/Image/flags/DE@2x.png" alt="" /><p>Germany</p></div>
                            <div><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#8B96A5"><path d="m438-338 226-226-57-57-169 169-84-84-57 57 141 141Zm42 258q-139-35-229.5-159.5T160-516v-244l320-120 320 120v244q0 152-90.5 276.5T480-80Zm0-84q104-33 172-132t68-220v-189l-240-90-240 90v189q0 121 68 220t172 132Zm0-316Z" /></svg><p>Verified</p></div>
                            <div><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#8B96A5"><path d="M325-111.5q-73-31.5-127.5-86t-86-127.5Q80-398 80-480.5t31.5-155q31.5-72.5 86-127t127.5-86Q398-880 480.5-880t155 31.5q72.5 31.5 127 86t86 127Q880-563 880-480.5T848.5-325q-31.5 73-86 127.5t-127 86Q563-80 480.5-80T325-111.5ZM480-162q26-36 45-75t31-83H404q12 44 31 83t45 75Zm-104-16q-18-33-31.5-68.5T322-320H204q29 50 72.5 87t99.5 55Zm208 0q56-18 99.5-55t72.5-87H638q-9 38-22.5 73.5T584-178ZM170-400h136q-3-20-4.5-39.5T300-480q0-21 1.5-40.5T306-560H170q-5 20-7.5 39.5T160-480q0 21 2.5 40.5T170-400Zm216 0h188q3-20 4.5-39.5T580-480q0-21-1.5-40.5T574-560H386q-3 20-4.5 39.5T380-480q0 21 1.5 40.5T386-400Zm268 0h136q5-20 7.5-39.5T800-480q0-21-2.5-40.5T790-560H654q3 20 4.5 39.5T660-480q0 21-1.5 40.5T654-400Zm-16-240h118q-29-50-72.5-87T584-782q18 33 31.5 68.5T638-640Zm-234 0h152q-12-44-31-83t-45-75q-26 36-45 75t-31 83Zm-200 0h118q9-38 22.5-73.5T376-782q-56 18-99.5 55T204-640Z" /></svg><p>Shipping</p></div>
                        </div>
                        <button className="inter-font hidden xl:block font-medium text-white rounded-md bg-linear-to-b from-[#127FFF] to-[#0067FF] text-center w-70 xl:w-62 h-10 cursor-pointer my-2">Send inquiry</button>
                        <button className="inter-font font-medium text-[#0D6EFD] rounded-md bg-white text-center w-70 h-10 cursor-pointer xl:w-62 hidden xl:block border-1 border-[#DEE2E7] my-2">Seller's profile</button>
                    </div>
                    <div className="xl:flex xl:justify-center xl:items-center space-x-2 hidden my-6"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#0D6EFD"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z" /></svg><p className="inter-font font-medium text-[#0D6EFD]">Save for later</p></div>
                </div>
            </div>
            <div className="hidden xl:flex xl:justify-between w-295 mx-auto  my-5 ">
                <div className="w-220 h-154 bg-white border-1 border-[#DEE2E7] rounded-md shadow-sm shadow-[#3838381A]">
                    <div className="w-full flex border-b-1 border-[#DEE2E7] px-2">
                        <div className=" border-b-2 border-[#0D6EFD] inter-font font-medium text-[#0D6EFD] text-center p-4">Description</div>
                        <div className="  inter-font font-medium text-[#8B96A5] text-center p-4">Reviews</div>
                        <div className="  inter-font font-medium text-[#8B96A5] text-center p-4">Shipping</div>
                        <div className="  inter-font font-medium text-[#8B96A5] text-center p-4">About seller</div>
                    </div>
                    <div className="px-5 py-4 flex flex-col space-y-6">
                        <p className="inter-font text-[#505050]">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. </p>
                        <table className="w-142 table-fixed">
                            <tbody>
                                <tr className="inter-font text-[#505050]">
                                    <td className="w-51 px-2.5 py-2 bg-[#EFF2F4] border-1 border-[#E0E7E9]">Model</td>
                                    <td className="px-2.5 py-2 border-1 border-[#E0E7E9]">#8786867</td>
                                </tr>
                                <tr className="inter-font text-[#505050]">
                                    <td className="w-51 px-2.5 py-2 bg-[#EFF2F4] border-1 border-[#E0E7E9]">Style</td>
                                    <td className="px-2.5 py-2 border-1 border-[#E0E7E9]">Classic style</td>
                                </tr>
                                <tr className="inter-font text-[#505050]">
                                    <td className="w-51 px-2.5 py-2 bg-[#EFF2F4] border-1 border-[#E0E7E9]">Certificate</td>
                                    <td className="px-2.5 py-2 border-1 border-[#E0E7E9]">ISO-898921212</td>
                                </tr>
                                <tr className="inter-font text-[#505050]">
                                    <td className="w-51 px-2.5 py-2 bg-[#EFF2F4] border-1 border-[#E0E7E9]">Size</td>
                                    <td className="px-2.5 py-2 border-1 border-[#E0E7E9]">34mm x 450mm x 19mm</td>
                                </tr>
                                <tr className="inter-font text-[#505050]">
                                    <td className="w-51 px-2.5 py-2 bg-[#EFF2F4] border-1 border-[#E0E7E9]">Memory</td>
                                    <td className="px-2.5 py-2 border-1 border-[#E0E7E9]">#36GB RAM</td>
                                </tr>
                            </tbody>
                        </table>
                        <div className="inter-font text-[#505050] *:flex *:items-center *:space-x-2 flex flex-col space-y-2.5">
                            <div><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg><p>Some great feature name here</p></div>
                            <div><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg><p>Lorem ipsum dolor sit amet, consectetur </p></div>
                            <div><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg><p>Duis aute irure dolor in reprehenderit</p></div>
                            <div><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="currentColor"><path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/></svg><p>Some great feature name here</p></div>
                        </div>
                    </div>
                </div>
                <div className="w-70 py-5 px-4 border-1 border-[#DEE2E7] rounded-md bg-white">
                    <p className="inter-font font-semibold dark">You may like</p>
                    <div className="py-3 h-full flex flex-col space-y-4">
                        <div className="min-w-61 min-h-20 max-w-61 max-h-20 flex space-x-2.5">
                            <div className="min-w-20 max-w-20 max-h-20 min-h-20  border-1 border-[#E0E0E0] rounded-md flex justify-center items-center">
                                <img className="min-w-18 max-w-18 max-h-18 min-h-18 " src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/image%2030.png" alt="" />
                            </div>
                            <div className="inter-font">
                                <p className=" dark">Men Blazers Sets Elegant Formal</p>
                                <p className="text-[#8B96A5]">$7.00 - $99.50</p>
                            </div>
                        </div>
                        <div className="min-w-61 min-h-20 max-w-61 max-h-20 flex space-x-2.5">
                            <div className="min-w-20 max-w-20 max-h-20 min-h-20  border-1 border-[#E0E0E0] rounded-md flex justify-center items-center">
                                <img className="min-w-18 max-w-18 max-h-18 min-h-18 " src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap.png" alt="" />
                            </div>
                            <div className="inter-font">
                                <p className=" dark">Men Blazers Sets Elegant Formal</p>
                                <p className="text-[#8B96A5]">$7.00 - $99.50</p>
                            </div>
                        </div>
                        <div className="min-w-61 min-h-20 max-w-61 max-h-20 flex space-x-2.5">
                            <div className="min-w-20 max-w-20 max-h-20 min-h-20  border-1 border-[#E0E0E0] rounded-md flex justify-center items-center">
                                <img className="min-w-18 max-w-18 max-h-18 min-h-18 " src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/2%201.png" alt="" />
                            </div>
                            <div className="inter-font">
                                <p className=" dark">Men Blazers Sets Elegant Formal</p>
                                <p className="text-[#8B96A5]">$7.00 - $99.50</p>
                            </div>
                        </div>
                        <div className="min-w-61 min-h-20 max-w-61 max-h-20 flex space-x-2.5">
                            <div className="min-w-20 max-w-20 max-h-20 min-h-20  border-1 border-[#E0E0E0] rounded-md flex justify-center items-center">
                                <img className="min-w-18 max-w-18 max-h-18 min-h-18 " src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap.png" alt="" />
                            </div>
                            <div className="inter-font">
                                <p className=" dark">Men Blazers Sets Elegant Formal</p>
                                <p className="text-[#8B96A5]">$7.00 - $99.50</p>
                            </div>
                        </div>
                        <div className="min-w-61 min-h-10 max-w-61 max-h-10 flex space-x-2.5">
                            <div className="min-w-20 max-w-20 max-h-20 min-h-20  border-1 border-[#E0E0E0] rounded-md flex justify-center items-center">
                                <img className="min-w-18 max-w-18 max-h-18 min-h-18 " src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/image%2026.png" alt="" />
                            </div>
                            <div className="inter-font">
                                <p className=" dark">Men Blazers Sets Elegant Formal</p>
                                <p className="text-[#8B96A5]">$7.00 - $99.50</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="p-2.5 lg:hidden">
                <p className="inter-font font-semibold text-lg dark">Similar products</p>
                <div className="my-2.5 flex items-center space-x-2 w-full overflow-x-scroll">
                    <div className="min-w-37.5 p-2 bg-white border-1 border-[#DEE2E7] rounded-md">
                        <img className="w-full" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/image%2026.png" alt="" />
                        <div className="my-1">
                            <p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font text-[#8B96A5] text-sm">Solid Backpack blue jeans large size</p>
                        </div>
                    </div>
                    <div className="min-w-37.5 p-2 bg-white border-1 border-[#DEE2E7] rounded-md">
                        <img className="w-full" src="http://localhost:5173/src/images/assets/Image/tech/8.png" alt="" />
                        <div className="my-1">
                            <p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font text-[#8B96A5] text-sm">T-shirts with multiple colors, for men</p>
                        </div>
                    </div>
                    <div className="min-w-37.5 p-2 bg-white border-1 border-[#DEE2E7] rounded-md">
                        <img className="w-full" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/2%201.png" alt="" />
                        <div className="my-1">
                            <p className="inter-font font-medium dark">$10.30</p>
                            <p className="inter-font text-[#8B96A5] text-sm">T-shirts with multiple colors, for men</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hidden inter-font lg:block px-2 py-4 bg-white my-5 xl:w-295 border-1 border-[#DEE2E7] rounded-md mx-auto">
                <p className="text-xl font-semibold dark">Related products</p>
                <div className="my-4 flex items-center gap-5 flex-wrap">
                    <div className="min-w-43">
                        <div className="min-w-43 min-h-43 max-w-43 max-h-43 bg-[#EEEEEE] flex justify-center items-center"><img className="min-w-39 min-h-39 max-w-39 max-h-39" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/image%2024.png" alt="" /></div>
                        <div className="my-3"><p className="text-[#505050]">Xiaomi Redmi 8 Original</p><p className="text-[#8B96A5]">$32.00-$40.00</p></div>
                    </div>
                    <div className="min-w-43">
                        <div className="min-w-43 min-h-43 max-w-43 max-h-43 bg-[#EEEEEE] flex justify-center items-center"><img className="min-w-39 min-h-39 max-w-39 max-h-39" src="http://localhost:5173/src/images/assets/image/tech/8.png" alt="" /></div>
                        <div className="my-3"><p className="text-[#505050]">Xiaomi Redmi 8 Original</p><p className="text-[#8B96A5]">$32.00-$40.00</p></div>
                    </div>
                    <div className="min-w-43">
                        <div className="min-w-43 min-h-43 max-w-43 max-h-43 bg-[#EEEEEE] flex justify-center items-center"><img className="min-w-39 min-h-39 max-w-39 max-h-39" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/tech/image%2086.png" alt="" /></div>
                        <div className="my-3"><p className="text-[#505050]">Xiaomi Redmi 8 Original</p><p className="text-[#8B96A5]">$32.00-$40.00</p></div>
                    </div>
                    <div className="min-w-43">
                        <div className="min-w-43 min-h-43 max-w-43 max-h-43 bg-[#EEEEEE] flex justify-center items-center"><img className="min-w-39 min-h-39 max-w-39 max-h-39" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap%20(2).png" alt="" /></div>
                        <div className="my-3"><p className="text-[#505050]">Xiaomi Redmi 8 Original</p><p className="text-[#8B96A5]">$32.00-$40.00</p></div>
                    </div>
                    <div className="min-w-43">
                        <div className="min-w-43 min-h-43 max-w-43 max-h-43 bg-[#EEEEEE] flex justify-center items-center"><img className="min-w-39 min-h-39 max-w-39 max-h-39" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/tech/image%2085.png" alt="" /></div>
                        <div className="my-3"><p className="text-[#505050]">Xiaomi Redmi 8 Original</p><p className="text-[#8B96A5]">$32.00-$40.00</p></div>
                    </div>
                    <div className="min-w-43">
                        <div className="min-w-43 min-h-43 max-w-43 max-h-43 bg-[#EEEEEE] flex justify-center items-center"><img className="min-w-39 min-h-39 max-w-39 max-h-39" src="http://localhost:5173/src/images/assets/image/interior/7.png" alt="" /></div>
                        <div className="my-3"><p className="text-[#505050]">Xiaomi Redmi 8 Original</p><p className="text-[#8B96A5]">$32.00-$40.00</p></div>
                    </div>
                </div>
            </div>
            <div className="hidden w-295 h-30 bg-[#005ADE] xl:flex xl:items-center mx-auto xl:justify-between mb-30 rounded-lg">
                <div   className="relative w-186 h-30 bg-[#237CFF] p-8">
                    <div id="redSkew" className="border-b-50 border-b-[#005ADE] border-l-116 border-l-transparent h-0 w-5 rotate-270 absolute bottom-9 -right-8.5"></div>
                    <p className="inter-font text-2xl font-semibold text-white">Super discount on more than 100 USD</p>
                    <p className="inter-font text-white opacity-70">Have you ever finally just write dummy info</p>
                </div>
                <div className="h-10 w-27 bg-[#FF9017] rounded-md mr-12 inter-font font-medium text-white px-4 py-2">Shop now</div>
            </div>
        </>
    )
}

export default Item;