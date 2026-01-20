
const Maincomponent = (props) => {
    return (
        <div className="container">
            <div className="product-card " key={props.id}>
                <img className="img-card" src={props.thumb} alt="" />
                <p>{props.series} </p>
            </div>
        </div>
    )
}
export default Maincomponent
