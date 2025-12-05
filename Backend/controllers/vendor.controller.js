import Vendor from "../models/vendor.model.js";

export const addVendor = async (req, res) => {
  const vendor = await Vendor.create(req.body);
  res.json(vendor);
};

export const getVendors = async (req, res) => {
  const vendors = await Vendor.find();
  res.json(vendors);
};
