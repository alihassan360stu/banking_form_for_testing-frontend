export default function ViewCustomer({ customer, close }) {


    return (

        <div className="modal show d-block">


            <div className="modal-dialog modal-lg">


                <div className="modal-content">


                    <div className="modal-header">


                        <h4>
                            Customer Details
                        </h4>


                        <button

                            className="btn-close"

                            onClick={close}

                        />


                    </div>



                    <div className="modal-body">


                        <div className="row">


                            {
                                Object.entries(customer).map(([key, value]) => (


                                    <div
                                        className="col-md-6 mb-3"
                                        key={key}
                                    >


                                        <strong>
                                            {key}
                                        </strong>


                                        <p className="form-control">

                                            {value}

                                        </p>


                                    </div>


                                ))

                            }



                        </div>



                    </div>



                </div>


            </div>


        </div>


    )


}