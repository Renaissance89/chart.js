import React, { useState, useEffect, useRef} from "react";
import { Chart as ChartJS, defaults } from "chart.js/auto";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import axios from "axios";

import "./App.css";

// import { DoughnutArray } from "./data/DoughnutArray.js";
import { barArray } from "./data/barArray.js";
import "bootstrap/dist/css/bootstrap.min.css";

defaults.maintainAspectRatio = false;
defaults.responsive = true;

defaults.plugins.title.display = true;
defaults.plugins.title.align = "start";
defaults.plugins.title.font.size = 20;
defaults.plugins.title.color = "black";

export const App = () => {
  const [barData, setBarData] = useState([]);
  const [pieData, setPieData] = useState([]);
  const [monthName, setmonthName] = useState(["March"]);
  // const [months, setMonths] = useState([]);
  // const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedValue, setSelectedValue] = useState("3");
  const handleChange = (event) => {
    setSelectedValue(event.target.value);
    setmonthName(event.target.options[event.target.selectedIndex].text)
    console.log(event.target.options[event.target.selectedIndex].text);
  };

  // const api1 = `http://localhost:4000/api/v1/store/monthly-stat-pie/${months}`;
  // const api2 = `http://localhost:4000/api/v1/store/monthly-plan/${months}`;
  // const api3 = `http://localhost:4000/api/v1/store/barChartApi/03`;

  useEffect(() => {
    axios
      .get(`http://localhost:4000/api/v1/store/barChartApi/${selectedValue}`)
      .then((response) => {
        setBarData(response.data.data.plan);
      })
      .catch((error) => {
        setError(error);
        console.log(error);
      });
    axios
      .get(
        `http://localhost:4000/api/v1/store/monthly-stat/${selectedValue}`
      )
      .then((response) => {
        setPieData(response.data.data.plan);       
      })
      .catch((error) => {
        setError(error);
        console.log(error);
      });
  }, [selectedValue]);

  return (
    <div className="App">
      <div className="dataCard revenueCard">
        <div className="float-left">
          <select
            class="form-select form-select-lg mb-3"
            aria-label=".form-select-lg example"
            name="month"
            id="monthSelect"

            value={selectedValue}
            onChange={handleChange}
          >
            <option value="01" name="January">January</option>
            <option value="02">February</option>
            <option value="03">March</option>
            <option value="04">April</option>
            <option value="05">May</option>
            <option value="06">June</option>
            <option value="07">July</option>
            <option value="08">August</option>
            <option value="09">September</option>
            <option value="10">October</option>
            <option value="11">November</option>
            <option value="12">December</option>
          </select>
          {selectedValue && <p>You selected: Month {selectedValue}</p>}
        </div>
        {/* <table class="table">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">First</th>
              <th scope="col">Last</th>
              <th scope="col">Handle</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">1</th>
              <td>Mark</td>
              <td>Otto</td>
              <td>@mdo</td>
            </tr>
            <tr>
              <th scope="row">2</th>
              <td>Jacob</td>
              <td>Thornton</td>
              <td>@fat</td>
            </tr>
            <tr>
              <th scope="row">3</th>
              <td colspan="2">Larry the Bird</td>
              <td>@twitter</td>
            </tr>
          </tbody>
        </table> */}
      </div>
      <div className="dataCard revenueCard">
        <Bar
          data={{
            labels: barData.map((data) => data._id),
            datasets: [
              {
                label: "Price ",
                data: barData.map((data) => data.count),
                backgroundColor: [
                  "rgba(43, 63, 229, 0.8)",
                  "rgba(250, 192, 19, 0.8)",
                  "rgba(253, 135, 135, 0.8)",
                  "rgba(256, 135, 135, 0.8)",
                  "rgba(259, 135, 135, 0.8)",
                  "rgba(262, 135, 135, 0.8)",
                  "rgba(265, 135, 135, 0.8)",
                  "rgba(268, 135, 135, 0.8)",
                ],
                borderRadius: 1,
              },
            ],
          }}
          options={{
            plugins: {
              title: {
                text: "Bar Chart",
              },
            },
          }}
        />
      </div>
      <div className="dataCard categoryCard">
        <br></br>
        <span>Statistics: {monthName} </span>
          {pieData.map(data=>(
            <ul key={data._id}>
              <li>Total sale :{data.totalPrice}</li>
              <li>Total  sold item :{data.totalSoldItems}</li>
              <li>Total not sold item :{data.totalUnSoldItems}</li>
            </ul>
            
          ))}

      </div>
      {/* <div className="dataCard categoryCard">
        <Doughnut
          data={{
            labels: DoughnutArray.map((data) => data.label),
            datasets: [
              {
                label: "Count",
                data: DoughnutArray.map((data) => data.value),
                backgroundColor: [
                  "rgba(43, 63, 229, 0.8)",
                  "rgba(250, 192, 19, 0.8)",
                  "rgba(253, 135, 135, 0.8)",
                  "rgba(256, 138, 138, 0.8)",
                ],
                borderColor: [
                  "rgba(43, 63, 229, 0.8)",
                  "rgba(250, 192, 19, 0.8)",
                  "rgba(253, 135, 135, 0.8)",
                  "rgba(256, 138, 138, 0.8)",
                ],
              },
            ],
          }}
          options={{
            plugins: {
              title: {
                text: "Revenue Sources",
              },
            },
          }}
        />
      </div> */}
 
    </div>
  );
};
