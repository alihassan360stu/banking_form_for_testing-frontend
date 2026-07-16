import { useEffect, useState } from "react";
import axios from "axios";

import SearchBar from "./SearchBar";
import ViewCustomer from "./ViewCustomer";


export default function CustomerTable() {


    const [customers, setCustomers] = useState([]);

    const [search, setSearch] = useState("");

    const [status, setStatus] = useState("");

    const [selected, setSelected] = useState(null);

    const loadCustomers = async () => {

        try {

            const res = await axios.get(
                "http://localhost:5000/api/customers"
            );

            setCustomers(res.data);


        } catch (error) {

            console.log(error);

        }

    };

    useEffect(() => {
        loadCustomers();
    }, []);

    const filteredCustomers = customers.filter((item) => {

        const searchMatch =

            item.fullName
                ?.toLowerCase()
                .includes(search.toLowerCase())

            ||

            item.cnic
                ?.includes(search)

            ||

            item.mobile
                ?.includes(search);

        const statusMatch =

            status === ""

            ||

            item.status === status;

        return searchMatch && statusMatch;


    });


    const statusColor = (status) => {

        if (status === "Completed")
            return "bg-success";

        if (status === "Failed")
            return "bg-danger";

        if (status === "Processing")
            return "bg-primary";

        return "bg-warning";

    };


    return (
        <>
            <div className="row mb-3">

                <div className="col-md-8">
                    <SearchBar
                        search={search}
                        setSearch={setSearch}

                    />

                </div>

                <div className="col-md-3">


                    <select

                        className="form-select"

                        value={status}

                        onChange={
                            (e) => setStatus(e.target.value)
                        }

                    >


                        <option value="">
                            All Status
                        </option>


                        <option>
                            Pending
                        </option>


                        <option>
                            Processing
                        </option>


                        <option>
                            Completed
                        </option>


                        <option>
                            Failed
                        </option>


                    </select>


                </div>




                <div className="col-md-1">


                    <button

                        className="btn btn-dark"

                        onClick={loadCustomers}

                    >

                        ↻

                    </button>


                </div>


            </div>





            <div className="card shadow">


                <div className="card-body">


                    <div className="table-responsive">


                        <table className="table table-hover">


                            <thead className="table-dark">


                                <tr>

                                    <th>Name</th>

                                    <th>CNIC</th>

                                    <th>Mobile</th>

                                    <th>Product</th>

                                    <th>Status</th>

                                    <th>Action</th>

                                </tr>


                            </thead>





                            <tbody>


                                {


                                    filteredCustomers.length === 0 ?


                                        (

                                            <tr>

                                                <td
                                                    colSpan="6"
                                                    className="text-center"
                                                >

                                                    No Record Found

                                                </td>

                                            </tr>


                                        )


                                        :


                                        filteredCustomers.map((item) => (


                                            <tr key={item._id}>


                                                <td>
                                                    {item.fullName}
                                                </td>



                                                <td>
                                                    {item.cnic}
                                                </td>



                                                <td>
                                                    {item.mobile}
                                                </td>



                                                <td>
                                                    {item.productType}
                                                </td>




                                                <td>


                                                    <span

                                                        className={
                                                            `badge ${statusColor(item.status)}`
                                                        }

                                                    >

                                                        {item.status}

                                                    </span>


                                                </td>





                                                <td>


                                                    <button

                                                        className="btn btn-sm btn-primary"

                                                        onClick={
                                                            () => setSelected(item)
                                                        }

                                                    >

                                                        View

                                                    </button>


                                                </td>



                                            </tr>


                                        ))


                                }




                            </tbody>



                        </table>



                    </div>


                </div>


            </div>







            {


                selected &&


                <ViewCustomer

                    customer={selected}

                    close={
                        () => setSelected(null)
                    }

                />


            }



        </>


    );


}