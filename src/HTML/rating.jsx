function Rating(props){
    const {stars} = props;
    let ratings = []
    for (let index = 0; index < 5; index++) {
        ratings.push(<svg key={index}  xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill={stars > index ? "#FF9017" : "#BDC4CD"}><path d="m233-120 65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Z"/></svg>)
    }
    return(ratings)
}

export default Rating;