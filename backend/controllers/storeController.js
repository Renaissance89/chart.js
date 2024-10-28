const Store = require("../models/storeModel");
const APIFeatures = require("./../utils/apiFeatures");
const axios = require("axios");

exports.getAllStores = async (req, res) => {
  try {
    const features = new APIFeatures(Store.find(), req.query).paginate();
    const data = await features.query;

    res.status(200).json({
      status: "success",
      results: data.length,
      data: {
        data,
      },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getMonthlyStat = async (req, res) => {
  //data for monthly values
  try {
    const months = req.params.month * 1; // 2021
    const plan = await Store.aggregate([
      {
        $addFields: {
          saleDate: {
            $dateFromString: {
              dateString: "$dateOfSale", // Assuming the field is 'dateOfSale'
              // format: "%Y-%m-%d"  // Format of the date string (optional)
            },
          },
        },
      },
      {
        $addFields: {
          month: { $month: "$saleDate" },
        },
      },
      {
        $match: {
          month: {
            $eq: months,
          },
        },
      },
      {
        $group: {
          _id: {
            month: { $month: "$saleDate" },
          },
          totalOrders: { $sum: 1 }, // Count the number of orders for each month
          totalPrice: { $sum:  {
            $cond: { if: { $eq: ["$sold", true] }, then: "$price", else: 0 },
          }, },
          totalSoldItems: {
            $sum: {
              $cond: { if: { $eq: ["$sold", true] }, then: 1, else: 0 },
            },
          },
          totalUnSoldItems: {
            $sum: {
              $cond: { if: { $eq: ["$sold", false] }, then: 1, else: 0 },
            },
          },
        },
      },
    ]);
    res.status(200).json({
      status: "success",
      length: plan.length,
      data: {
        plan,
      },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err,
    });
  }
};

exports.getMonthlyStatForPie = async (req, res) => {
  //data for monthly values
  try {
    const months = req.params.month * 1; // 2021
    const plan = await Store.aggregate([

      {
        $addFields: {
          saleDate: {
            $dateFromString: {
              dateString: "$dateOfSale", // Assuming the field is 'dateOfSale'
              // format: "%Y-%m-%d"  // Format of the date string (optional)
            },
          },
        },
      },
      {
        $addFields: {
          month: { $month: "$saleDate" },
        },
      },
      {
        $match: {
          month: {
            $eq: months,
          },
        },
      },
      // {
      //   $group: {
      //     _id: {
      //       month: { $month: "$saleDate" },
      //     },
      //     totalOrders: { $sum: 1 }, // Count the number of orders for each month
      //     totalPrice: { $sum: "$price" },
      //     jewelery: {
      //       $sum: {
      //         $cond: {
      //           if: { $eq: ["$category", "jewelery"] },
      //           then: 1,
      //           else: 0,
      //         },
      //       },
      //     },
      //     menclothing: {
      //       $sum: {
      //         $cond: {
      //           if: { $eq: ["$category", "men's clothing"] },
      //           then: 1,
      //           else: 0,
      //         },
      //       },
      //     },
      //     electronics: {
      //       $sum: {
      //         $cond: {
      //           if: { $eq: ["$category", "electronics"] },
      //           then: 1,
      //           else: 0,
      //         },
      //       },
      //     },
      //     womenclothing: {
      //       $sum: {
      //         $cond: {
      //           if: { $eq: ["$category", "women's clothing"] },
      //           then: 1,
      //           else: 0,
      //         },
      //       },
      //     },
      //   },
      // },
    ]);
    res.status(200).json({
      status: "success",
      length: plan.length,
      data: {
        plan,
      },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err,
    });
  }
};

exports.getMonthlyPlan = async (req, res) => {
  //data for monthly values
  try {
    const months = req.params.month * 1; // 2021
    const plan = await Store.aggregate([
      {
        $addFields: {
          saleDate: {
            $dateFromString: {
              dateString: "$dateOfSale", // Assuming the field is 'dateOfSale'
              // format: "%Y-%m-%d"  // Format of the date string (optional)
            },
          },
        },
      },
      {
        $addFields: {
          month: { $month: "$saleDate" },
        },
      },
      {
        $match: {
          month: {
            $eq: months,
          },
        },
      },
      {
        $group: {
          _id: {
            month: { $month: "$saleDate" },
          },
          totalOrders: { $sum: 1 }, // Count the number of orders for each month
          totalPrice: { $sum:  {
              $cond: { if: { $eq: ["$sold", true] }, then: "$price", else: 0 },
            }, },
          totalSoldItems: {
            $sum: {
              $cond: { if: { $eq: ["$sold", true] }, then: 1, else: 0 },
            },
          },
          totalUnSoldItems: {
            $sum: {
              $cond: { if: { $eq: ["$sold", false] }, then: 1, else: 0 },
            },
          },
        },
      },

      // {
      //   $sort: { "_id.month": 1 }  // Sort the results by year and month
      // }
    ]);
    res.status(200).json({
      status: "success",
      length: plan.length,
      data: {
        plan,
      },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err,
    });
  }
};

exports.getMonthlyDetails = async (req, res) => {
  //data for monthly values
  try {
    const months = req.params.month * 1; // 2021
    const plan = await Store.aggregate([
      {
        $addFields: {
          saleDate: {
            $dateFromString: {
              dateString: "$dateOfSale", // Assuming the field is 'dateOfSale'
              // format: "%Y-%m-%d"  // Format of the date string (optional)
            },
          },
        },
      },
      {
        $addFields: {
          month: { $month: "$saleDate" },
        },
      },
      {
        $match: {
          month: {
            $eq: months,
          },
        },
      }

      // {
      //   $sort: { "_id.month": 1 }  // Sort the results by year and month
      // }
    ]);
    res.status(200).json({
      status: "success",
      length: plan.length,
      data: {
        plan,
      },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err,
    });
  }
};

exports.combineAllApi = async (req, res) => {
  try {
    const months = req.params.month * 1;
    const api1 = `http://localhost:4000/api/v1/store/monthly-stat-pie/${months}`;
    const api2 = `http://localhost:4000/api/v1/store/monthly-plan/${months}`;
    const api3 = `http://localhost:4000/api/v1/store/barChartApi/${months}`;

    const [response1, response2,response3] = await Promise.all([
      axios.get(api1),
      axios.get(api2),
      axios.get(api3),
    ]);

    const combinedData = {
      api1Data: response1.data,
      api2Data: response2.data,
      api3Data: response3.data,
    };

    res.status(200).json({
      status: "success",
      data: {
        combinedData,
      },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err,
    });
  }
};

exports.barChartApi = async (req, res) => {
  try {
    const months = req.params.month * 1;
    const plan = await Store.aggregate([
      {
        $addFields: {
          saleDate: {
            $dateFromString: {
              dateString: "$dateOfSale", // Assuming the field is 'dateOfSale'
              // format: "%Y-%m-%d"  // Format of the date string (optional)
            },
          },
        },
      },
      {
        $addFields: {
          month: { $month: "$saleDate" },
        },
      },
      {
        $match: {
          month: {
            $eq: months,
          },
        },
      },
      {
        $bucket: {
          groupBy: "$price",
          boundaries: [0, 101, 201, 301, 401, 501, 601, 701, 801],
          default: "901-above",
          output: {
            count: { $sum: 1 },
          },
        },
      },
    ]);
    res.status(200).json({
      status: "success",
      length: plan.length,
      data: {
        plan,
      },
    });
  } catch (err) {
    res.status(404).json({
      status: "fail",
      message: err,
    });
  }
};
