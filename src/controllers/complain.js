import AppError from "../../utils/AppError.js";
import { Complain } from "../models/Complain.js";
const handleGetComplain = async (req, res) => {
  let model = req.body;
  
  model.userId = req.user.userId;
 
  let complain = new Complain(model);
  await complain.save();
  res.json({ msg: "Complain Sent" });
};
export default handleGetComplain;
export const handleGetComplainCount = async (req, res) => {
  let [active, pending, fulfilled] = await Promise.all([
    Complain.find({ status: "Active" }),
    Complain.find({ status: "Pending" }),
    Complain.find({ status: "Fulfilled" }),
  ]);

  res.json({
    NOfTotal: active.length + pending.length + fulfilled.length,
    NOfActive: active.length,
    NOfPending: pending.length,
    NOfFulfilled: fulfilled.length,
  });
};

export const handleFetchAllComplains = async (req, res) => {
  let allComplains = await Complain.find().sort({ createdAt: -1 });

  return res.json({ data: [...allComplains] });
};

export const handleFetchComplain = async (req, res) => {
  let complainId = req.params.complainId;
  // console.log(complainId)
  let complain = await Complain.findById({ _id: complainId });
  if (!complain) {
    throw new AppError("Not Found", 404);
  }

  res.json({ data: complain });
};


export const handleChangeStatus = async(req,res) =>{
  let complainId = req.params.complainId;
  const complaint = await Complain.findById(complainId);
console.log("hello")
if (!complaint) {
   throw new AppError("Not Found", 404);
} else {
  if (complaint.status.toLocaleLowerCase() === "pending") complaint.status = "Active";
  else if (complaint.status.toLocaleLowerCase() === "active") complaint.status = "Fulfilled";
  else {
    console.log("Status cannot be updated");
    return;
  }

  await complaint.save();
  console.log(complaint)
  res.json({msg:"Updated",status:complaint.status});
}
}