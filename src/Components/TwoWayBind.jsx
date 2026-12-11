import { useState } from "react";
import Sample from "./Sample";
import './TwoWayBind.css';

function TwoWayBind() {

    const [name, setName] = useState({
       company_name:"",
        company_slogan:"",
         user_name:"",
         position:"",
         mobile:"",
         email:"",
         website:"",
         address:""

    });

    const handleChange = (e) => {
        const {name, value} = e.target;
        setName((prev)=>({...prev,[name]:value}));
    };


    return (
        <>
  <h1>Company Details Form</h1>
           <div className="main">  <label>Company Name&nbsp;</label>
           
            <input
                type="text"
                name="company_name"
                value={name.company_name}
                onChange={handleChange}
                placeholder="Enter Company name"
            />
<br></br>
             <label>Company Slogan&nbsp;</label>
            <input
                type="text"
                name="company_slogan"
                value={name.company_slogan}
                onChange={handleChange}
                placeholder="Enter Company Slogan"
            />

  <br></br><label>Name&nbsp;</label>
              <input
                type="text"
                name="user_name"
                value={name.user_name}
                onChange={handleChange}
                placeholder="Enter Name"
            /> 

<br></br><label>Position&nbsp;</label>
              <input
                type="text"
                name="position"
                value={name.position}
                onChange={handleChange}
                placeholder="Enter position"
            /> 

            <br></br><label>Mobile&nbsp;</label>
              <input
                type="text"
                name="mobile"
                value={name.mobile}
                onChange={handleChange}
                placeholder="Enter Mobile"
            /> 

<br></br><label>Email&nbsp;</label>
              <input
                type="text"
                name="email"
                value={name.email}
                onChange={handleChange}
                placeholder="Enter Email"
            /> 

<br></br><label>Website&nbsp;</label>
              <input
                type="text"
                name="website"
                value={name.website}
                onChange={handleChange}
                placeholder="Enter Website"
            /> 

<br></br><label>Address&nbsp;</label>
              <input
                type="text"
                name="address"
                value={name.address}
                onChange={handleChange}
                placeholder="Enter Address"
               
            /> 

</div>
          <Sample data={name} />
        </>
    )
}

export default TwoWayBind