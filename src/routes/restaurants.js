const express = require("express");
const Restaurant = require("../models/Restaurant");

const router = express.Router();

function sortVal(v) {
  if (!v) return null;
  const s = String(v).toUpperCase();
  if (s === "ASC") return 1;
  if (s === "DESC") return -1;
  return null;
}

// 1) GET /restaurants
router.get("/", async (req, res) => {
  try {
    const order = sortVal(req.query.sortBy);

    if (order) {
      const docs = await Restaurant.find({})
        .select("cuisine name city restaurant_id")
        .sort({ restaurant_id: order });

      return res.json(
        docs.map((d) => ({
          id: d._id,
          cuisines: d.cuisine,
          name: d.name,
          city: d.city,
          restaurant_id: d.restaurant_id
        }))
      );
    }

    const docs = await Restaurant.find({});
    return res.json(docs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// 2) GET /restaurants/cuisine/:cuisine
router.get("/cuisine/:cuisine", async (req, res) => {
  try {
    const cuisine = req.params.cuisine;
    const docs = await Restaurant.find({ cuisine });
    return res.json(docs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// 4) GET /restaurants/Delicatessen
router.get("/Delicatessen", async (req, res) => {
  try {
    const docs = await Restaurant.find({
      cuisine: "Delicatessen",
      city: { $ne: "Brooklyn" }
    })
      .select("cuisine name city -_id")
      .sort({ name: 1 });

    return res.json(
      docs.map((d) => ({
        cuisines: d.cuisine,
        name: d.name,
        city: d.city
      }))
    );
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;