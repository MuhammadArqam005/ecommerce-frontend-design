import logo from "../images/assets/Layout/Brand/logo-colored.png"
import { NavLink, useNavigate, useLocation } from "react-router-dom"


function Cart() {
    const navigate = useNavigate()
    return (
        <>
            <div id="header" className="grid px-2 grid-cols-[65%_35%] grid-row-[1fr_1fr] lg:grid-cols-[16%_minmax(600px,665px)_24%] lg:grid-rows-1 py-2 justify-between m-0 bg-white w-full gap-y-4 items-center xl:px-32">
                <div className="flex  items-center col-start-1 col-end-2 space-x-2 inter-font font-normal dark"><svg className="cursor-pointer lg:hidden" onClick={() => navigate(-1)} xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1C1C1C"><path d="M360-240 120-480l240-240 56 56-144 144h568v80H272l144 144-56 56Z" /></svg><p className="inter-font font-semibold text-lg lg:hidden">Shopping cart </p><img src={logo} alt="" className="hidden w-29 lg:block" /></div>
                <div className="hidden lg:flex lg:flex-wrap  lg:justify-end space-x-5 col-start-2 col-end-3 lg:col-start-3 lg:col-end-4">
                    <span className="flex flex-col items-center fill-[#1c1c1c] lg:fill-[#8B96A5]"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill=""><path d="M367-527q-47-47-47-113t47-113q47-47 113-47t113 47q47 47 47 113t-47 113q-47 47-113 47t-113-47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Z" /></svg><p className="inter-font font-normal text-xs lg:text-[#8B96A5]">Profile</p></span>
                    <span className=" lg:flex lg:flex-col lg:items-center hidden"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#8B96A5"><path d="M80-80v-720q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H240L80-80Zm160-320h320v-80H240v80Zm0-120h480v-80H240v80Zm0-120h480v-80H240v80Z" /></svg><p className="inter-font font-normal text-xs gray-500">Message</p></span>
                    <span className=" lg:flex lg:flex-col lg:items-center hidden"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#8B96A5"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Z" /></svg><p className="inter-font font-normal text-xs gray-500">Orders</p>
                    </span>
                    <span className="flex flex-col items-center fill-[#1c1c1c] lg:fill-[#8B96A5]"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill=""><path d="M223.5-103.5Q200-127 200-160t23.5-56.5Q247-240 280-240t56.5 23.5Q360-193 360-160t-23.5 56.5Q313-80 280-80t-56.5-23.5Zm400 0Q600-127 600-160t23.5-56.5Q647-240 680-240t56.5 23.5Q760-193 760-160t-23.5 56.5Q713-80 680-80t-56.5-23.5ZM208-800h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Z" /></svg><p className="inter-font font-normal text-xs lg:text-[#8B96A5]">My Cart</p></span>
                </div>
            </div>
            <div className="my-0.5 flex flex-col items-center justify-center flex-wrap gap-5 lg:flex-row ">
                <div className="lg:w-220">
                    <p className="inter-font font-semibold dark text-2xl p-6">My cart (3)</p>
                    <div className="w-full p-4 bg-white border-y-1 border-[#EFF2F4] inter-font flex flex-col space-y-5">
                        <div className="flex items-start space-x-2.5">
                            <div className="min-w-18 min-h-18 max-w-18 max-h-18 border-1 border-[#E0E0E0] rounded-md flex justify-center items-center">
                                <img className="min-w-16 min-h-16 max-w-16 max-h-16" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/Bitmap.png" alt="" />
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="dark">T-shirts with multiple colors for men</p>
                                <p className="text-[#8B96A5] text-sm">Size: medium, Color: blue Seller: Artel Market</p>
                            </div>
                            <div className="min-w-10 min-h-10 max-w-10 max-h-10 flex justify-center items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8B96A5"><path d="M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z" /></svg>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="w-40 h-10 bg-white flex items-center justify-center">
                                <div className="w-10 h-10 border-1 border-[#DEE2E7] rounded-l-md flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8B96A5"><path d="M200-440v-80h560v80H200Z" /></svg>
                                </div>
                                <div className="w-20 h-10 border-1 border-[#DEE2E7] flex justify-center items-center">2</div>
                                <div className="w-10 h-10 border-1 border-[#DEE2E7] rounded-r-md flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8B96A5"><path d="M440-120v-320H120v-80h320v-320h80v320h320v80H520v320h-80Z" /></svg>
                                </div>
                            </div>
                            <p className="font-medium dark">$78.99</p>
                        </div>
                    </div>
                    <div className="w-full p-4 bg-white border-y-1 border-[#EFF2F4] inter-font flex flex-col space-y-5">
                        <div className="flex items-start space-x-2.5">
                            <div className="min-w-18 min-h-18 max-w-18 max-h-18 border-1 border-[#E0E0E0] rounded-md flex justify-center items-center">
                                <img className="min-w-16 min-h-16 max-w-16 max-h-16" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/cloth/image%2026.png" alt="" />
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="dark">T-shirts with multiple colors for men</p>
                                <p className="text-[#8B96A5] text-sm">Size: medium, Color: blue Seller: Artel Market</p>
                            </div>
                            <div className="min-w-10 min-h-10 max-w-10 max-h-10 flex justify-center items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8B96A5"><path d="M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z" /></svg>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="w-40 h-10 bg-white flex items-center justify-center">
                                <div className="w-10 h-10 border-1 border-[#DEE2E7] rounded-l-md flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8B96A5"><path d="M200-440v-80h560v80H200Z" /></svg>
                                </div>
                                <div className="w-20 h-10 border-1 border-[#DEE2E7] flex justify-center items-center">2</div>
                                <div className="w-10 h-10 border-1 border-[#DEE2E7] rounded-r-md flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8B96A5"><path d="M440-120v-320H120v-80h320v-320h80v320h320v80H520v320h-80Z" /></svg>
                                </div>
                            </div>
                            <p className="font-medium dark">$78.99</p>
                        </div>
                    </div>
                    <div className="w-full p-4 bg-white border-y-1 border-[#EFF2F4] inter-font flex flex-col space-y-5">
                        <div className="flex items-start space-x-2.5">
                            <div className="min-w-18 min-h-18 max-w-18 max-h-18 border-1 border-[#E0E0E0] rounded-md flex justify-center items-center">
                                <img className="min-w-16 min-h-16 max-w-16 max-h-16" src="http://localhost:5173/src/images/assets/Layout/alibaba/Image/tech/image%2085.png" alt="" />
                            </div>
                            <div className="flex flex-col space-y-1">
                                <p className="dark">T-shirts with multiple colors for men</p>
                                <p className="text-[#8B96A5] text-sm">Size: medium, Color: blue Seller: Artel Market</p>
                            </div>
                            <div className="min-w-10 min-h-10 max-w-10 max-h-10 flex justify-center items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8B96A5"><path d="M480-160q-33 0-56.5-23.5T400-240q0-33 23.5-56.5T480-320q33 0 56.5 23.5T560-240q0 33-23.5 56.5T480-160Zm0-240q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 33-23.5 56.5T480-400Zm0-240q-33 0-56.5-23.5T400-720q0-33 23.5-56.5T480-800q33 0 56.5 23.5T560-720q0 33-23.5 56.5T480-640Z" /></svg>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="w-40 h-10 bg-white flex items-center justify-center">
                                <div className="w-10 h-10 border-1 border-[#DEE2E7] rounded-l-md flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8B96A5"><path d="M200-440v-80h560v80H200Z" /></svg>
                                </div>
                                <div className="w-20 h-10 border-1 border-[#DEE2E7] flex justify-center items-center">2</div>
                                <div className="w-10 h-10 border-1 border-[#DEE2E7] rounded-r-md flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8B96A5"><path d="M440-120v-320H120v-80h320v-320h80v320h320v80H520v320h-80Z" /></svg>
                                </div>
                            </div>
                            <p className="font-medium dark">$78.99</p>
                        </div>
                    </div>
                </div>
                <div className="flex items-center flex-col space-y-3">
                    <div className="hidden xl:block min-w-70 bg-white py-5 px-4 inter-font">
                        <p className="text-[#505050]">Have a coupon?</p>
                        <div className="my-2 flex ite items-center justify-center">
                            <input className="w-41 h-10 p-2.5 border-1 border-[#E0E0E0] rounded-l-md" placeholder="Add coupon" type="text" />
                            <button className="w-21 h-10 font-medium border-1 border-[#E0E0E0] rounded-r-md text-[#0D6EFD]">Apply</button>

                        </div>
                    </div>
                    <div className="w-full lg:w-70 p-4 bg-white border-y-1 border-[#EFF2F4] inter-font flex flex-col space-y-5">
                        <div>
                            <div className="flex items-center justify-between"><p className="roboto-font text-[#8B96A5]">Items (3):</p><p className="inter-font font-medium dark">$32.00</p></div>
                            <div className="flex items-center justify-between"><p className="roboto-font text-[#8B96A5]">Shipping:</p><p className="inter-font font-medium dark">$10.00</p></div>
                            <div className="flex items-center justify-between"><p className="roboto-font text-[#8B96A5]">Tax:</p><p className="inter-font font-medium dark">$7.00</p></div>
                        </div>
                        <div className="inter-font font-semibold text-lg dark flex items-center justify-between">
                            <p>Total:</p>
                            <p>$220.00</p>
                        </div>
                        <button className="w-62 text-center py-2.5 inter-font font-medium text-white bg-[#00B517] rounded-md mx-auto">Checkout (3 items)</button>
                    </div>
                </div>
            </div>

            <div className="p-2.5 inter-font">
                <p className="font-semibold text-lg dark">Saved for later</p>
                <div className="my-5 flex flex-col items-center space-y-2">
                    <div className="min-w-9/10 p-2 bg-white border-1 border-[#DEE2E7] rounded-md flex space-x-2">
                        <img className="min-w-24.5 min-h-24.5 max-w-24.5 max-h-24.5" src="http://localhost:5173/src/images/assets/Image/tech/image%2029.png" alt="" />
                        <div>
                            <p className="text-[#505050]">Regular Fit Resort Shirt</p>
                            <p className="text-[#333333] font-semibold">$57.70</p>
                            <div className="flex flex-wrap gap-3 items-center  my-3">
                                <button className="w-24.5 text-center py-2 font-medium text-sm text-[#0D6EFD] border-1 border-[#DEE2E7] rounded-md">Move to cart</button>
                                <button className="w-24.5 text-center py-2 font-medium text-sm text-[#FA3434] border-1 border-[#DEE2E7] rounded-md">Remove</button>
                            </div>
                        </div>
                    </div>
                    <div className="min-w-9/10 p-2 bg-white border-1 border-[#DEE2E7] rounded-md flex space-x-2">
                        <img className="min-w-24.5 min-h-24.5 max-w-24.5 max-h-24.5" src="http://localhost:5173/src/images/assets/Image/tech/image%2023.png" alt="" />
                        <div>
                            <p className="text-[#505050]">Regular Fit Resort Shirt</p>
                            <p className="text-[#333333] font-semibold">$57.70</p>
                            <div className="flex flex-wrap gap-3 items-center  my-3">
                                <button className="w-24.5 text-center py-2 font-medium text-sm text-[#0D6EFD] border-1 border-[#DEE2E7] rounded-md">Move to cart</button>
                                <button className="w-24.5 text-center py-2 font-medium text-sm text-[#FA3434] border-1 border-[#DEE2E7] rounded-md">Remove</button>
                            </div>
                        </div>
                    </div>
                    <div className="min-w-9/10 p-2 bg-white border-1 border-[#DEE2E7] rounded-md flex space-x-2">
                        <img className="min-w-24.5 min-h-24.5 max-w-24.5 max-h-24.5" src="http://localhost:5173/src/images/assets/Image/tech/8.png" alt="" />
                        <div>
                            <p className="text-[#505050]">Regular Fit Resort Shirt</p>
                            <p className="text-[#333333] font-semibold">$57.70</p>
                            <div className="flex flex-wrap gap-3 items-center  my-3">
                                <button className="w-24.5 text-center py-2 font-medium text-sm text-[#0D6EFD] border-1 border-[#DEE2E7] rounded-md">Move to cart</button>
                                <button className="w-24.5 text-center py-2 font-medium text-sm text-[#FA3434] border-1 border-[#DEE2E7] rounded-md">Remove</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hidden w-295 h-30 bg-[#005ADE] xl:flex xl:items-center mx-auto xl:justify-between mb-30 rounded-lg">
                <div className="relative w-186 h-30 bg-[#237CFF] p-8">
                    <div id="redSkew" className="border-b-50 border-b-[#005ADE] border-l-116 border-l-transparent h-0 w-5 rotate-270 absolute bottom-9 -right-8.5"></div>
                    <p className="inter-font text-2xl font-semibold text-white">Super discount on more than 100 USD</p>
                    <p className="inter-font text-white opacity-70">Have you ever finally just write dummy info</p>
                </div>
                <div className="h-10 w-27 bg-[#FF9017] rounded-md mr-12 inter-font font-medium text-white px-4 py-2">Shop now</div>
            </div>

        </>
    )
}

export default Cart