import { useState } from "react";
import "./bills.css";

function Bills(){
    const [currentAmount] = useState(0);
    const progress = 0;

    const overlayStyle = {
        background: `conic-gradient(
        #4caf50 0% ${progress}%,
        #d3d3d3 ${progress}% 100%
        )`
    }

    const [bills, setBills] = useState([
        {
            id:1,
            name: "",
            cost: ""
        }
    ])

    const addBill = () =>{
        setBills([
            ...bills,
            {
                id: Date.now(),
                name: "",
                cost: ""
            }
        ])
    }

    const updateBill = (id, field, value) =>{
        setBills(
            bills.map(bill =>
            bill.id === id ? {...bill, [field]: value} : bill
            )
        )
    }

    return(
        <div className="bills-page">

            <div className="bills-section">
                <h2>Bills To Pay</h2>
                <button>Add Bill</button>
            </div>
        </div>
    )
}

export default Bills;

