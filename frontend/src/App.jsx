import React, { useState, useEffect, useRef } from "react";
import { Chart as ChartJS, defaults } from "chart.js/auto";
import { Bar } from "react-chartjs-2";
import axios from "axios";

import "./App.css";

// import { DoughnutArray } from "./data/DoughnutArray.js";
// import { barArray } from "./data/barArray.js";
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
  const [monthName, setmonthName] = useState("March");
  // const [months, setMonths] = useState([]);
  // const [loading, setLoading] = useState(true);
  //  const [selectedOption, setSelectedOption] = useState('March');
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [error, setError] = useState(null);
  const [selectedValue, setSelectedValue] = useState("03");
  const handleChange = (event) => {
    setSelectedValue(event.target.value);
    setmonthName(event.target.options[event.target.selectedIndex].text);
  };

  // const api1 = `http://localhost:4000/api/v1/store/monthly-stat-pie/${months}`;
  // const api2 = `http://localhost:4000/api/v1/store/monthly-plan/${months}`;
  // const api3 = `http://localhost:4000/api/v1/store/barChartApi/03`;

 
  // const fetchData =  (page, limit) => {
  //   axios
  //     .get(`http://localhost:4000/api/v1/store`, {
  //       params: {
  //         page: page, // Query parameter for the page
  //         limit: limit, // Query parameter for the number of items per page
  //       },
  //     })
  //     .then((response) => {
  //       setData(response.data.data.data);
  //       console.log(data);
  //     })
  //     .catch((error) => {
  //       setError(error);
  //     });    
  // }
  // if(monthName == "All"){
  //   fetchData(page,limit);
  // }
  

  // useEffect(() => {
    
  // }, [page, limit]);
  useEffect(() => {
    axios
      .get(`http://localhost:4000/api/v1/store/barChartApi/${selectedValue}`)
      .then((response) => {
        setBarData(response.data.data.plan);
      })
      .catch((error) => {
        setError(error);
      });
    axios
      .get(`http://localhost:4000/api/v1/store/monthly-stat/${selectedValue}`)
      .then((response) => {
        setPieData(response.data.data.plan);
      })
      .catch((error) => {
        setError(error);
      });
      if(monthName !== "All"){
        
        axios
        .get(`http://localhost:4000/api/v1/store/monthly/${selectedValue}`)
        .then((response) => {
          setData(response.data.data.plan);
        })
        .catch((error) => {
          setError(error);
        });
      }else{        
        axios
        .get(`http://localhost:4000/api/v1/store`, {
          params: {
            page: page, // Query parameter for the page
            limit: limit, // Query parameter for the number of items per page
          },
        })
        .then((response) => {
          setData(response.data.data.data);
        })
        .catch((error) => {
          setError(error);
        });
      }
 
  }, [selectedValue, page, limit]);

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
            <option value="00">All</option>
            <option value="01">January</option>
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
          {selectedValue && (
            <p>
              You selected: Month {monthName} {selectedValue}
            </p>
          )}
        </div>
        <table class="table">
          <thead>
            <tr>
              <th scope="col">title</th>
              <th scope="col">price</th>
              <th scope="col">description</th>
              <th scope="col">category</th>
              <th scope="col">image</th>
              <th scope="col">sold</th>
              <th scope="col">dateOfSale</th>
            </tr>
          </thead>
          <tbody>
            {data.map((i) => (
              <tr key={i._id}>
                <td>{i.title}</td>
                <td>{i.price}</td>
                <td>{i.description}</td>
                <td>{i.category}</td>
                <td>
                  <a href={i.image} target="_blank">
                    image!
                  </a>
                </td>
                <td>{i.sold ? "true" : "false"}</td>
                <td>{i.dateOfSale}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
              Records: {data.length}
         </p>
         <p>
              Page no : {page}
         </p>
        <button
          class="btn btn-primary"
          onClick={() => setPage(page - 1)}
          disabled={page === 1 }
        >
          Previous
        </button>
        &nbsp;
        <button
          class="btn btn-primary"
          onClick={() => setPage(page + 1)}
          disabled={page === 7}
        >
          Next
        </button>
        <br></br>
      </div>
      <div className="dataCard barCard">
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
        {pieData.map((data) => (
          <ul key={data._id}>
            <li>Total sale :{data.totalPrice}</li>
            <li>Total sold item :{data.totalSoldItems}</li>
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
