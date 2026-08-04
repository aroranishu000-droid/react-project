function Student(props)
{
return(
    <div className="backred">
        <h1>Name is : {props.name} </h1>
         <h1> {props.course} </h1>
          <h1>  {props.Address.area} </h1>
           <h1>  {props.Address.city} </h1>
            <h1>  {props.Address.pincode} </h1>

    </div>
)
}
export  default Student;