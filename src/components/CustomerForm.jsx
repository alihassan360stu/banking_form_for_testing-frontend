import { useState } from "react";
import axios from "axios";


export default function CustomerForm({ close }) {


    const [data, setData] = useState({});



    const change = (e) => {

        setData({

            ...data,

            [e.target.name]: e.target.value

        })

    }



    const submit = async (e) => {
        e.preventDefault();

        await axios.post(
            "http://localhost:5000/api/customers",
            data
        );
        alert("Customer Saved");
        close();
    }

    return (

        <div className="modal show d-block">

            <div className="modal-dialog modal-xl">


                <div className="modal-content">


                    <form onSubmit={submit}>


                        <div className="modal-header">


                            <h4>
                                Customer Information
                            </h4>


                            <button
                                type="button"
                                className="btn-close"
                                onClick={close}
                            />


                        </div>



                        <div className="modal-body">


                            <div className="row">


                                {
                                    [
                                        ["fullName", "Full Name"],
                                        ["fatherName", "Father Name"],
                                        ["motherName", "Mother Name"],
                                        ["cnic", "CNIC"],
                                        ["mobile", "Mobile"],
                                        ["email", "Email"],
                                        ["address", "Address"],
                                        ["city", "City"],
                                        ["companyName", "Company Name"],
                                        ["accountNumber", "Account Number"],
                                        ["iban", "IBAN"],
                                        ["branchName", "Branch Name"],
                                        ["monthlyIncome", "Monthly Income"]

                                    ].map((field) => (


                                        <div className="col-md-4 mb-3"
                                            key={field[0]}
                                        >


                                            <label>
                                                {field[1]}
                                            </label>


                                            <input

                                                className="form-control"

                                                name={field[0]}

                                                onChange={change}

                                            />


                                        </div>


                                    ))


                                }




                                <div className="col-md-4 mb-3">


                                    <label>
                                        Gender
                                    </label>


                                    <select
                                        className="form-select"
                                        name="gender"
                                        onChange={change}
                                    >


                                        <option>
                                            Select
                                        </option>


                                        <option>
                                            Male
                                        </option>


                                        <option>
                                            Female
                                        </option>


                                    </select>


                                </div>





                                <div className="col-md-4 mb-3">


                                    <label>
                                        Province
                                    </label>


                                    <select
                                        className="form-select"
                                        name="province"
                                        onChange={change}
                                    >


                                        <option>
                                            Select Province
                                        </option>

                                        <option>
                                            Sindh
                                        </option>

                                        <option>
                                            Punjab
                                        </option>

                                        <option>
                                            KPK
                                        </option>

                                        <option>
                                            Balochistan
                                        </option>


                                    </select>


                                </div>





                                <div className="col-md-4 mb-3">


                                    <label>
                                        Product Type
                                    </label>


                                    <select

                                        className="form-select"

                                        name="productType"

                                        onChange={change}

                                    >


                                        <option>
                                            Select Product
                                        </option>

                                        <option>
                                            Current Account
                                        </option>

                                        <option>
                                            Saving Account
                                        </option>

                                        <option>
                                            Loan
                                        </option>


                                    </select>


                                </div>



                            </div>


                        </div>




                        <div className="modal-footer">


                            <button
                                className="btn btn-success"
                            >

                                Submit

                            </button>


                        </div>



                    </form>



                </div>


            </div>


        </div>


    )


}