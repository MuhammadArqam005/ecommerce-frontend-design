import {  useState } from "react"
import { NavLink, useNavigate, useLocation } from "react-router-dom"
import logo from "../images/assets/Layout/Brand/logo-colored.png"
import SubHeader from "./subheader.jsx"
import dropDownIcon from "../images/assets/Layout/Form/input-group/Icon/control/Vector.png"
import dropUpIcon from "../images/assets/Layout/Form/input-group/Icon/control/Vector2.png"
import Rating from "./rating.jsx"
import Subscribe from "./subscribe.jsx"

function ItemList() {
    const navigate = useNavigate()
    const location = useLocation();
    const [categoryDrop, setCategoryDrop] = useState(true)
    const [brandsDrop, setBrandsDrop] = useState(true)
    const [featuresDrop, setFeaturesDrop] = useState(true)
    const [filters, setFilters] = useState([])
    const [priceRangeDrop, setPriceRangeDrop] = useState(true)
    const [conditionDrop, setConditionDrop] = useState(true)
    const [ratingDrop, setRatingDrop] = useState(true)
    const paths = location.pathname.split('/').filter(path => path);
    // itemView true listview false gridview
    const [itemView, setItemView] = useState(true)

    function clickView() {
        setItemView(itemView => !itemView)
    }
    function dropDown(func) {
        func(prevDrop => !prevDrop)
    }
    function changeFilters(e) {
        if (e.target.checked) {
            setFilters([...filters, e.target.name])
        }
        else {
            let index = filters.indexOf(e.target.name);
            filters.splice(index, 1)
            setFilters([...filters])
        }
    }
    function deleteFilter(name) {
        let filter = document.getElementById(name);
        filter.click()
    }
    return (
        <>
                <div id="header" className="grid px-2 grid-cols-[65%_35%] grid-row-[1fr_1fr] lg:grid-cols-[16%_minmax(600px,665px)_24%] lg:grid-rows-1 py-2 justify-between m-0 bg-white w-full gap-y-4 items-center xl:px-32">
                    <div className="flex  items-center col-start-1 col-end-2 space-x-2 inter-font font-normal dark"><svg className="cursor-pointer lg:hidden" onClick={() => navigate(-1)} xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1C1C1C"><path d="M360-240 120-480l240-240 56 56-144 144h568v80H272l144 144-56 56Z" /></svg><p className="inter-font font-semibold text-lg lg:hidden">Mobile accessory </p><img src={logo} alt="" className="hidden w-29 lg:block" /></div>
                    <div id="searchField" className="flex row-start-2 col-start-1 col-end-3 lg:col-start-2 lg:col-end-3 items-center border-1 border-[#0D6EFD] rounded-lg lg:row-start-1">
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
            <div className="flex flex-col justify-center xl:flex-row xl:space-x-6">
                <div className="w-full  xl:w-60">
                    <div className="px-2 xl:px-0 xl:py-3 w-full xl:w-60 inter-font border-t-1 border-[#DEE2E7] font-normal">
                        <nav className="w-full overflow-x-scroll xl:overflow-x-auto xl:w-60">
                            <ul className="">
                                <div className="xl:flex items-center justify-between hidden cursor-pointer" onClick={() => dropDown(setCategoryDrop)}><p className="inter-font font-semibold dark">Category</p>{categoryDrop ? <img src={dropDownIcon} alt="" /> : <img src={dropUpIcon} alt="" />}
                                </div>
                                <div className={`space-x-2 my-3 flex *:min-w-max inter-font *:p-2 max-xl:*:bg-[#EFF2F4] *:rounded-md *:text-[#0D6EFD] xl:flex-col xl:w-60 xl:space-x-0 xl:*:text-[#505050] ${categoryDrop ? 'xl:hidden' : 'xl:flex'}`}>
                                    <NavLink to="/tablets">Tablets</NavLink>
                                    <NavLink to="/ipads">Ipads</NavLink>
                                    <NavLink to="/Ipods">Ipods</NavLink>
                                    <NavLink to="/phones">Phones</NavLink>
                                    <NavLink to="/smartwatches">Smart Watches</NavLink>
                                </div>
                                <div className={`hidden inter-font text-[#0D6EFD] ${categoryDrop ? 'xl:hidden' : 'xl:block'}`}>See all</div>
                            </ul>
                        </nav>
                    </div>
                    <div className="hidden xl:block py-3 xl:w-60 border-t-1 border-[#DEE2E7]">
                        <div className="flex items-center justify-between cursor-pointer" onClick={() => dropDown(setBrandsDrop)}><p className="inter-font font-semibold dark">Brands</p>{brandsDrop ? <img src={dropDownIcon} alt="" /> : <img src={dropUpIcon} alt="" />}
                        </div>
                        <div className={`my-3 *:min-w-max inter-font *:p-2 max-xl:*:bg-[#EFF2F4] *:rounded-md  xl:flex-col xl:w-60  ${brandsDrop ? 'xl:hidden' : 'xl:flex'}`}>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="samsung" id="samsung" onChange={changeFilters} /><label htmlFor="samsung" >Samsung</label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="apple" id="apple" onChange={changeFilters} /><label htmlFor="apple">Apple</label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="huawei" id="huawei" onChange={changeFilters} /><label htmlFor="huawei">Huawei</label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="poco" id="poco" onChange={changeFilters} /><label htmlFor="poco">Poco</label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="lenovo" id="lenovo" onChange={changeFilters} /><label htmlFor="lenovo">Lenovo</label></div>
                        </div>
                        <div className={` inter-font text-[#0D6EFD] ${brandsDrop ? 'xl:hidden' : 'xl:block'}`}>See all</div>
                    </div>
                    <div className="hidden xl:block py-3 xl:w-60 border-t-1 border-[#DEE2E7]">
                        <div className="flex items-center justify-between cursor-pointer" onClick={() => dropDown(setFeaturesDrop)}><p className="inter-font font-semibold dark">Features</p>{featuresDrop ? <img src={dropDownIcon} alt="" /> : <img src={dropUpIcon} alt="" />}
                        </div>
                        <div className={`my-3 *:min-w-max inter-font *:p-2 max-xl:*:bg-[#EFF2F4] *:rounded-md  xl:flex-col xl:w-60  ${featuresDrop ? 'xl:hidden' : 'xl:flex'}`}>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="metallic" id="metallic" onChange={changeFilters} /><label htmlFor="metallic" >Metallic</label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="plasticCover" id="plasticCover" onChange={changeFilters} /><label htmlFor="plasticCover">Plastic Cover</label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="8gbRam" id="8gbRam" onChange={changeFilters} /><label htmlFor="8gbRam">8GB Ram</label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="superPower" id="superPower" onChange={changeFilters} /><label htmlFor="superPower">Super Power</label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="largeMemory" id="largeMemory" onChange={changeFilters} /><label htmlFor="largeMemory">Large Memory</label></div>
                        </div>
                        <div className={` inter-font text-[#0D6EFD] ${featuresDrop ? 'xl:hidden' : 'xl:block'}`}>See all</div>
                    </div>
                    <div className="hidden xl:block py-3 xl:w-60 border-t-1 border-[#DEE2E7]">
                        <div className="flex items-center justify-between cursor-pointer" onClick={() => dropDown(setPriceRangeDrop)}><p className="inter-font font-semibold dark">Price range</p>{priceRangeDrop ? <img src={dropDownIcon} alt="" /> : <img src={dropUpIcon} alt="" />}
                        </div>
                        <div className={`my-3 inter-font   xl:flex-col xl:w-60  ${priceRangeDrop ? 'xl:hidden' : 'xl:flex'}`}>
                            <div>
                                <input type="range" name="price" id="price" min={0} max={999999} />
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="flex flex-col"><label htmlFor="minPrice">Min</label><input type="text" className="w-28 bg-white border-1 border-[#DEE2E7] rounded-md p-2.5" placeholder="0" id="minPrice" name="minPrice" /></div>
                                <div className="flex flex-col"><label htmlFor="maxPrice">Max</label><input type="text" className="w-28 bg-white border-1 border-[#DEE2E7] rounded-md p-2.5" placeholder="0" id="maxPrice" name="maxPrice" /></div>
                            </div>
                        </div>
                        <div className={`cursor-pointer hover:bg-[#0D6EFD] hover:text-white transition duration-200 ease-in-out w-57 py-2.5 shadow-xs shadow-[#38383814] text-center inter-font bg-white border-1  border-[#DEE2E7] rounded-md font-medium text-[#0D6EFD] ${priceRangeDrop ? 'xl:hidden' : 'xl:block'}`}>Apply</div>
                    </div>
                    <div className="hidden xl:block py-3 xl:w-60 border-t-1 border-[#DEE2E7]">
                        <div className="flex items-center justify-between cursor-pointer" onClick={() => dropDown(setConditionDrop)}><p className="inter-font font-semibold dark">Condition</p>{conditionDrop ? <img src={dropDownIcon} alt="" /> : <img src={dropUpIcon} alt="" />}
                        </div>
                        <div className={`my-3 *:min-w-max inter-font *:p-2 max-xl:*:bg-[#EFF2F4] *:rounded-md  xl:flex-col xl:w-60  ${conditionDrop ? 'xl:hidden' : 'xl:flex'}`}>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="any" id="any" onChange={changeFilters} /><label htmlFor="any" >Any</label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="refurbished" id="refurbished" onChange={changeFilters} /><label htmlFor="refurbished">Refurbished</label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="brandNew" id="brandNew" onChange={changeFilters} /><label htmlFor="brandNew">Brand New</label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="oldItems" id="oldItems" onChange={changeFilters} /><label htmlFor="oldItems">Old Items</label></div>
                        </div>
                    </div>
                    <div className="hidden xl:block py-3 xl:w-60 border-t-1 border-[#DEE2E7]">
                        <div className="flex items-center justify-between cursor-pointer" onClick={() => dropDown(setRatingDrop)}><p className="inter-font font-semibold dark">Ratings</p>{ratingDrop ? <img src={dropDownIcon} alt="" /> : <img src={dropUpIcon} alt="" />}
                        </div>
                        <div className={`my-3 *:min-w-max inter-font *:p-2 max-xl:*:bg-[#EFF2F4] *:rounded-md  xl:flex-col xl:w-60  ${ratingDrop ? 'xl:hidden' : 'xl:flex'}`}>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="fiveRating" id="fiveRating" onChange={changeFilters} /><label htmlFor="fiveRating"><div className="flex items-center"><Rating stars={5}></Rating></div></label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="fourRating" id="fourRating" onChange={changeFilters} /><label htmlFor="fourRating"><div className="flex items-center"><Rating stars={4}></Rating></div></label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="threeRating" id="threeRating" onChange={changeFilters} /><label htmlFor="threeRating"><div className="flex items-center"><Rating stars={3}></Rating></div></label></div>
                            <div className="flex items-center space-x-3"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="twoRating" id="twoRating" onChange={changeFilters} /><label htmlFor="twoRating"><div className="flex items-center"><Rating stars={2}></Rating></div></label></div>
                        </div>
                    </div>
                </div>
                <div className="xl:w-230">
                    <div className="flex py-2.5 border-y-1 border-[#DEE2E7] justify-center xl:bg-white xl:border-x-1 xl:rounded-md items-center space-x-1 xl:space-x-2.5">
                        <p className="hidden xl:block inter-font xl:w-124">12,911 items in <span className="font-semibold">Mobile accessory</span></p>
                        <div className="hidden  xl:flex xl:items-center w-36 xl:justify-between"><input type="checkbox" className="appearance-none relative w-5 h-5 border-2 border-[#BDBDBD] cursor-pointer rounded-md checked:bg-[#0D6EFD] transition duration-100 ease-in" name="verified" id="verified" />Verified only<label htmlFor="verified"></label></div>
                        <select className="hidden inter-font xl:block w-43 h-10 border-1 border-[#DEE2E7] rounded-md px-2.5" name="feature" id="feature">
                            <option value="Feature">Feature</option>
                            <option value="Option1">Option1</option>
                            <option value="Option2">Option2</option>
                            <option value="Option3">Option3</option>
                        </select>
                        <div className="inter-font font-medium text-sm dark py-1.5 px-4.5 flex items-center justify-center space-x-3 border-1 border-[#DEE2E7] rounded-md xl:hidden">
                            <p>Sort: Newest</p>
                            <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="#8B96A5"><path d="M120-240v-80h240v80H120Zm0-200v-80h480v80H120Zm0-200v-80h720v80H120Z" /></svg>
                        </div>
                        <div className="inter-font font-medium text-sm dark py-1.5 px-4.5 flex items-center justify-center space-x-3 border-1 border-[#DEE2E7] rounded-md xl:hidden">
                            <p>Filter (3)</p>
                            <svg xmlns="http://www.w3.org/2000/svg" height="18px" viewBox="0 -960 960 960" width="18px" fill="#8B96A5"><path d="M440-160q-17 0-28.5-11.5T400-200v-240L168-736q-15-20-4.5-42t36.5-22h560q26 0 36.5 22t-4.5 42L560-440v240q0 17-11.5 28.5T520-160h-80Zm40-308 198-252H282l198 252Zm0 0Z" /></svg>
                        </div>
                        <div className="flex justify-center items-center">
                            <div className={`w-7.5 h-7.5 border-1 border-[#DEE2E7] rounded-l-md flex justify-center items-center ${itemView ? 'bg-white' : 'bg-[#EFF2F4]'} cursor-pointer`} onClick={clickView}><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#1C1C1C"><path d="M120-520v-320h320v320H120Zm0 400v-320h320v320H120Zm400-400v-320h320v320H520Zm0 400v-320h320v320H520Z" /></svg></div>
                            <div className={`w-7.5 h-7.5 border-1 border-[#DEE2E7] rounded-r-md flex justify-center items-center ${itemView ? 'bg-[#EFF2F4]' : 'bg-white'} cursor-pointer`} onClick={clickView}><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#1C1C1C"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" /></svg></div>
                        </div>
                    </div>
                    <div className="flex w-full overflow-x-scroll xl:overflow-x-auto py-4 px-2.5 space-x-1.5 cursor-pointer">
                        {filters.map((filter, index) => {
                            return (
                                <div key={index} className="flex space-x-2 items-center py-1.5 px-2.5 border-1 border-[#0D6EFD] rounded-md" onClick={() => deleteFilter(filter)}>
                                    <p>{filter}</p>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#8B96A5"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" /></svg>
                                </div>
                            )
                        })}
                    </div>
                    <div className={`flex ${itemView ? "flex-col" : "flex-wrap space-x-2"} mx-auto lg:w-230 justify-center items-center space-y-2`}>
                        <div className={`flex bg-white items-center ${itemView ? 'w-85 px-2 lg:w-full' : " w-fit flex-col lg:w-74"} space-x-2 border-1 border-[#DEE2E7] rounded-md py-3`}>
                            <img className={`min-w-24.5 min-h-24.5 ${itemView ? 'lg:min-w-52.5 lg:min-h-52.5' : 'lg:w-57.5 lg:h-57.5'}`} src="src/images/assets/Image/tech/image%2032.png" alt="" />
                            <hr className={` ${itemView ? "hidden" : "block"} w-full my-4 mr-0 border-1 border-[#EFF2F4]`} />
                            <div className={`flex items-start ${itemView ? "px-0" : "px-2"}`}>
                            <div className={`flex flex-col space-y-1.5`}>
                                <p className="inter-font text-[#505050]">Regular Fit Resort Shirt</p>
                                <p className="inter-font text-[#333333]">$57.70</p>
                                <div className="flex items-center flex-wrap gap-1.5">
                                    <div className="flex items-center">
                                        <div className="flex items-center"><Rating stars={4}></Rating></div>
                                    </div>
                                    <p className="inter-font text-sm text-[#FF9017]">7.5</p>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="6px" viewBox="0 -960 960 960" width="6px" fill="#DEE2E7"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" /></svg>
                                    <p className="inter-font text-sm text-[#DEE2E7]">154 orders</p>
                                    <p className="inter-font text-sm text-[#00B517]">Free Shipping</p>
                                </div>
                            <p className="hidden lg:block inter-font text-[#505050]">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                            <p className="hidden lg:block inter-font font-medium text-[#0D6EFD]">View details</p>
                            </div>
                            <div className="hidden min-w-10 min-h-10 bg-white lg:flex lg:justify-center lg:items-center border-1 border-[#DEE2E7] rounded-md shadow-xs shadow-[#38383814]"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#0D6EFD"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z"/></svg></div>
                            </div>
                        </div>
                        <div className={`flex bg-white items-center ${itemView ? 'w-85 px-2 lg:w-full' : " w-fit flex-col lg:w-74"} space-x-2 border-1 border-[#DEE2E7] rounded-md py-3`}>
                            <img className={`min-w-24.5 min-h-24.5 ${itemView ? 'lg:min-w-52.5 lg:min-h-52.5' : 'lg:w-57.5 lg:h-57.5'}`} src="src/images/assets/Image/tech/image%2023.png" alt="" />
                            <hr className={` ${itemView ? "hidden" : "block"} w-full my-4 mr-0 border-1 border-[#EFF2F4]`} />
                            <div className={`flex items-start ${itemView ? "px-0" : "px-2"}`}>
                            <div className={`flex flex-col space-y-1.5`}>
                                <p className="inter-font text-[#505050]">Regular Fit Resort Shirt</p>
                                <p className="inter-font text-[#333333]">$57.70</p>
                                <div className="flex items-center flex-wrap gap-1.5">
                                    <div className="flex items-center">
                                        <div className="flex items-center"><Rating stars={4}></Rating></div>
                                    </div>
                                    <p className="inter-font text-sm text-[#FF9017]">7.5</p>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="6px" viewBox="0 -960 960 960" width="6px" fill="#DEE2E7"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" /></svg>
                                    <p className="inter-font text-sm text-[#DEE2E7]">154 orders</p>
                                    <p className="inter-font text-sm text-[#00B517]">Free Shipping</p>
                                </div>
                            <p className="hidden lg:block inter-font text-[#505050]">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                            <p className="hidden lg:block inter-font font-medium text-[#0D6EFD]">View details</p>
                            </div>
                            <div className="hidden min-w-10 min-h-10 bg-white lg:flex lg:justify-center lg:items-center border-1 border-[#DEE2E7] rounded-md shadow-xs shadow-[#38383814]"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#0D6EFD"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z"/></svg></div>
                            </div>
                        </div>
                        <div className={`flex bg-white items-center ${itemView ? 'w-85 px-2 lg:w-full' : " w-fit flex-col lg:w-74"} space-x-2 border-1 border-[#DEE2E7] rounded-md py-3`}>
                            <img className={`min-w-24.5 min-h-24.5 ${itemView ? 'lg:min-w-52.5 lg:min-h-52.5' : 'lg:w-57.5 lg:h-57.5'}`} src="src/images/assets/Image/tech/image%2033.png" alt="" />
                            <hr className={` ${itemView ? "hidden" : "block"} w-full my-4 mr-0 border-1 border-[#EFF2F4]`} />
                            <div className={`flex items-start ${itemView ? "px-0" : "px-2"}`}>
                            <div className={`flex flex-col space-y-1.5`}>
                                <p className="inter-font text-[#505050]">Regular Fit Resort Shirt</p>
                                <p className="inter-font text-[#333333]">$57.70</p>
                                <div className="flex items-center flex-wrap gap-1.5">
                                    <div className="flex items-center">
                                        <div className="flex items-center"><Rating stars={4}></Rating></div>
                                    </div>
                                    <p className="inter-font text-sm text-[#FF9017]">7.5</p>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="6px" viewBox="0 -960 960 960" width="6px" fill="#DEE2E7"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" /></svg>
                                    <p className="inter-font text-sm text-[#DEE2E7]">154 orders</p>
                                    <p className="inter-font text-sm text-[#00B517]">Free Shipping</p>
                                </div>
                            <p className="hidden lg:block inter-font text-[#505050]">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                            <p className="hidden lg:block inter-font font-medium text-[#0D6EFD]">View details</p>
                            </div>
                            <div className="hidden min-w-10 min-h-10 bg-white lg:flex lg:justify-center lg:items-center border-1 border-[#DEE2E7] rounded-md shadow-xs shadow-[#38383814]"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#0D6EFD"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z"/></svg></div>
                            </div>
                        </div>
                        <div className={`flex bg-white items-center ${itemView ? 'w-85 px-2 lg:w-full' : " w-fit flex-col lg:w-74"} space-x-2 border-1 border-[#DEE2E7] rounded-md py-3`}>
                            <img className={`min-w-24.5 min-h-24.5 ${itemView ? 'lg:min-w-52.5 lg:min-h-52.5' : 'lg:w-57.5 lg:h-57.5'}`} src="src/images/assets/Image/tech/image%2034.png" alt="" />
                            <hr className={` ${itemView ? "hidden" : "block"} w-full my-4 mr-0 border-1 border-[#EFF2F4]`} />
                            <div className={`flex items-start ${itemView ? "px-0" : "px-2"}`}>
                            <div className={`flex flex-col space-y-1.5`}>
                                <p className="inter-font text-[#505050]">Regular Fit Resort Shirt</p>
                                <p className="inter-font text-[#333333]">$57.70</p>
                                <div className="flex items-center flex-wrap gap-1.5">
                                    <div className="flex items-center">
                                        <div className="flex items-center"><Rating stars={4}></Rating></div>
                                    </div>
                                    <p className="inter-font text-sm text-[#FF9017]">7.5</p>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="6px" viewBox="0 -960 960 960" width="6px" fill="#DEE2E7"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" /></svg>
                                    <p className="inter-font text-sm text-[#DEE2E7]">154 orders</p>
                                    <p className="inter-font text-sm text-[#00B517]">Free Shipping</p>
                                </div>
                            <p className="hidden lg:block inter-font text-[#505050]">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                            <p className="hidden lg:block inter-font font-medium text-[#0D6EFD]">View details</p>
                            </div>
                            <div className="hidden min-w-10 min-h-10 bg-white lg:flex lg:justify-center lg:items-center border-1 border-[#DEE2E7] rounded-md shadow-xs shadow-[#38383814]"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#0D6EFD"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z"/></svg></div>
                            </div>
                        </div>
                        <div className={`flex bg-white items-center ${itemView ? 'w-85 px-2 lg:w-full' : " w-fit flex-col lg:w-74"} space-x-2 border-1 border-[#DEE2E7] rounded-md py-3`}>
                            <img className={`min-w-24.5 min-h-24.5 ${itemView ? 'lg:min-w-52.5 lg:min-h-52.5' : 'lg:w-57.5 lg:h-57.5'}`} src="src/images/assets/Image/tech/8.png" alt="" />
                            <hr className={` ${itemView ? "hidden" : "block"} w-full my-4 mr-0 border-1 border-[#EFF2F4]`} />
                            <div className={`flex items-start ${itemView ? "px-0" : "px-2"}`}>
                            <div className={`flex flex-col space-y-1.5`}>
                                <p className="inter-font text-[#505050]">Regular Fit Resort Shirt</p>
                                <p className="inter-font text-[#333333]">$57.70</p>
                                <div className="flex items-center flex-wrap gap-1.5">
                                    <div className="flex items-center">
                                        <div className="flex items-center"><Rating stars={4}></Rating></div>
                                    </div>
                                    <p className="inter-font text-sm text-[#FF9017]">7.5</p>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="6px" viewBox="0 -960 960 960" width="6px" fill="#DEE2E7"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" /></svg>
                                    <p className="inter-font text-sm text-[#DEE2E7]">154 orders</p>
                                    <p className="inter-font text-sm text-[#00B517]">Free Shipping</p>
                                </div>
                            <p className="hidden lg:block inter-font text-[#505050]">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua</p>
                            <p className="hidden lg:block inter-font font-medium text-[#0D6EFD]">View details</p>
                            </div>
                            <div className="hidden min-w-10 min-h-10 bg-white lg:flex lg:justify-center lg:items-center border-1 border-[#DEE2E7] rounded-md shadow-xs shadow-[#38383814]"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#0D6EFD"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z"/></svg></div>
                            </div>
                        </div>
                    </div>
                    <div className="p-2.5 lg:hidden">
                        <p className="inter-font font-semibold text-lg dark">You may also like</p>
                        <div className="my-2.5 flex items-center space-x-2 w-full overflow-x-scroll">
                            <div className="min-w-37.5 p-2 bg-white border-1 border-[#DEE2E7] rounded-md">
                                <img className="w-full" src="src/images/assets/Layout/alibaba/Image/cloth/image%2026.png" alt="" />
                                <div className="my-1">
                                    <p className="inter-font font-medium dark">$10.30</p>
                                    <p className="inter-font text-[#8B96A5] text-sm">Solid Backpack blue jeans large size</p>
                                </div>
                            </div>
                            <div className="min-w-37.5 p-2 bg-white border-1 border-[#DEE2E7] rounded-md">
                                <img className="w-full" src="src/images/assets/Image/tech/8.png" alt="" />
                                <div className="my-1">
                                    <p className="inter-font font-medium dark">$10.30</p>
                                    <p className="inter-font text-[#8B96A5] text-sm">T-shirts with multiple colors, for men</p>
                                </div>
                            </div>
                            <div className="min-w-37.5 p-2 bg-white border-1 border-[#DEE2E7] rounded-md">
                                <img className="w-full" src="src/images/assets/Layout/alibaba/Image/cloth/2%201.png" alt="" />
                                <div className="my-1">
                                    <p className="inter-font font-medium dark">$10.30</p>
                                    <p className="inter-font text-[#8B96A5] text-sm">T-shirts with multiple colors, for men</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="hidden lg:flex justify-between my-10 ml-auto w-87 h-10">
                        <select className="hidden inter-font xl:block w-31 h-10 bg-white border-1 border-[#DEE2E7] rounded-md px-2.5" name="page" id="page">
                            <option value="show10">Show 10</option>
                            <option value="show1">Show 1</option>
                            <option value="show2">Show 2</option>
                            <option value="show3">Show 2</option>
                        </select>
                        <div className="w-54 flex inter-font font-medium *:border-1 *:border-[#DEE2E7] h-10 *:w-11 *:10 *:flex *:justify-center *:items-center *:[&:not(#activePage)]:bg-white  [&:has(#activePage)]:text-[#8B96A5]">
                            <div className="rounded-l-md"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8B96A5"><path d="M640-80 240-480l400-400 71 71-329 329 329 329-71 71Z"/></svg></div>
                            <div id="activePage">1</div>
                            <div>2</div>
                            <div>3</div>
                            <div className="rounded-r-md"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1C1C1C"><path d="m321-80-71-71 329-329-329-329 71-71 400 400L321-80Z"/></svg></div>
                        </div>
                    </div>
                </div>
            </div>
            <Subscribe/>
        </>
    )
}

export default ItemList