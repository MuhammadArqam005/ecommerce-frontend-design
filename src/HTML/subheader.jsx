import dropDownIcon from "../images/assets/Layout/Form/input-group/Icon/control/Vector.png"
import dropUpIcon from "../images/assets/Layout/Form/input-group/Icon/control/Vector2.png"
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
import { useState } from "react"


function SubHeader(){
    const locationArr = [DE, AE, CN, DK, FR, GB, icon, IT, RU, US]
    const [locationDrop, setLocationDrop] = useState(true)
    const [currentLoc, setCurrentLoc] = useState(DE)
    function dropDown(e) {
        setLocationDrop(locationDrop => !locationDrop)
    }

    function selectLoc(e) {
        setCurrentLoc(e.target.getAttribute('src'))
        // let nextElem = e.target.parentElement.nextElementSibling;
        // locationDrop ? nextElem.classList.remove('hidden') : nextElem.classList.add('hidden')
        setLocationDrop(locationDrop => !locationDrop)
    }
    return (
        <div className="hidden lg:flex lg:items-center lg:px-2 lg:justify-between xl:px-32 py-4 bg-white inter-font font-medium dark">
                <nav>
                    <ul className="flex justify-center items-center space-x-6">
                        <li className="flex justify-center items-center space-x-0.5"><svg id="menuIcon" className="cursor-pointer" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1C1C1C"><path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" /></svg><p>All category</p></li>
                        <li>Hot offers</li>
                        <li>Gift boxes</li>
                        <li>Projects</li>
                        <li>Menu item</li>
                        <li className="flex items-center justify-center space-x-0.5"><p>Help</p><img src="src/images/assets/Layout/Form/input-group/Icon/control/Vector.png" alt="" /></li>
                    </ul>
                </nav>
                <div className="flex items-center space-x-8">
                    <select name="currency" id="currency" className="w-32 cursor-pointer">
                        <option value="option1">English, USD</option>
                        <option value="option2">Option 2</option>
                        <option value="option3">Option 3</option>
                        <option value="option4">Option 4</option>
                    </select>
                    <div id="locationDrop" className="relative dropdown">
                        <div className="flex space-x-1 justify-between items-center cursor-pointer" onClick={dropDown} >
                            <p>Ship to</p>
                            <img src={currentLoc} alt="" className="w-6" />
                            {locationDrop ? <img src={dropDownIcon} alt="" /> : <img src={dropUpIcon} alt="" />}
                        </div>
                        <div className={`${locationDrop ? 'hidden' : 'block'} w-10  *:p-2 *:border-b-1 border-1 absolute *:cursor-pointer *:bg-gray-200 *:hover:bg-gray-300 right-2 dropcontent`}>
                            {
                                locationArr.map((loc, index) => {
                                    return (
                                        <img key={index} src={loc} alt="" onClick={selectLoc} />
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            </div>
    )
}

export default SubHeader;