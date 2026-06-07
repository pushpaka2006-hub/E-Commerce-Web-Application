const express = require("express");

const Order = require("../models/Order");

const auth = require("../middleware/auth");

const router = express.Router();

router.post(
  "/checkout",
  auth,
  async (req, res) => {

    const order =
      await Order.create({

        user: req.user.id,

        products:
        req.body.products,

        totalAmount:
        req.body.totalAmount

      });

    res.json(order);

  }
);

router.get(
  "/myorders",
  auth,
  async (req, res) => {

    const orders =
      await Order.find({

        user: req.user.id

      })
      .populate("products.product");

    res.json(orders);

  }
);

module.exports = router;